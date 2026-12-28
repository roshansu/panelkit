package main

import (
	"bufio"
	_ "embed"
	"encoding/json"
	"errors"
	"flag"
	"fmt"
	"os"
	"path/filepath"
	"strconv"
	"strings"
)

//go:embed preview.html
var template string

//go:embed studio.js
var studio string

//go:embed designer.js
var designer string

//go:embed plugins.js
var plugins string

//go:embed runtime/worker.bundle.js
var worker string

//go:embed THIRD_PARTY_NOTICES
var credits string

func pluginSource() string {
	b, _ := json.Marshal(worker)
	return "/*" + credits + "*/\n" + strings.Replace(plugins, "__WORKER__", string(b), 1) + "\n"
}

//go:embed market.js
var market string

//go:embed registry.json
var registryData string
//go:embed extensions.js
var embeddedExtensions string

var page = strings.Replace(strings.Replace(template, "/*__EXTENSIONS__*/", embeddedExtensions, 1), "/*__STUDIO__*/", studio+"\n"+designer+"\n"+pluginSource()+strings.Replace(market, "__REGISTRY__", registryData, 1), 1)

type Stack struct {
	Language  string `json:"language"`
	Framework string `json:"framework"`
}

var stacks = []Stack{{"Java", "spring-boot"}, {"JavaScript / TypeScript", "express"}, {"JavaScript / TypeScript", "nestjs"}, {"JavaScript / TypeScript", "nextjs"}, {"C#", "aspnet"}}

type Resource struct {
	Name   string   `json:"name"`
	Fields []string `json:"fields"`
}
type Config struct {
	DisableExecutables bool             `json:"disableExecutables,omitempty"`
	Multi              bool             `json:"multi,omitempty"`
	Models             map[string]Model `json:"models,omitempty"`
	Role               string           `json:"role,omitempty"`
	Database           string           `json:"database,omitempty"`
	Theme              map[string]any   `json:"theme,omitempty"`
	Stack
	Resources []Resource `json:"resources"`
}

func detect() []Stack {
	found := map[string]bool{}
	for _, pattern := range []string{"pom.xml", "build.gradle", "build.gradle.kts", "*.csproj", "package.json"} {
		files, _ := filepath.Glob(pattern)
		for _, file := range files {
			data, err := os.ReadFile(file)
			if err != nil {
				continue
			}
			switch pattern {
			case "package.json":
				var pkg struct{ Dependencies, DevDependencies map[string]string }
				if json.Unmarshal(data, &pkg) != nil {
					continue
				}
				for dep, id := range map[string]string{"express": "express", "next": "nextjs", "@nestjs/core": "nestjs"} {
					if pkg.Dependencies[dep] != "" || pkg.DevDependencies[dep] != "" {
						found[id] = true
					}
				}
			case "*.csproj":
				if strings.Contains(string(data), "Microsoft.NET.Sdk.Web") {
					found["aspnet"] = true
				}
			default:
				if strings.Contains(string(data), "org.springframework.boot") {
					found["spring-boot"] = true
				}
			}
		}
	}
	var result []Stack
	for _, s := range stacks {
		if found[s.Framework] {
			result = append(result, s)
		}
	}
	return result
}
func choose(reader *bufio.Reader, label string, options []string, def string) (string, error) {
	fmt.Println(label)
	for i, opt := range options {
		fmt.Printf("  %d. %s\n", i+1, opt)
	}
	fmt.Printf("Choose [%s]: ", def)
	line, err := reader.ReadString('\n')
	if err != nil && len(line) == 0 {
		return "", err
	}
	v := strings.TrimSpace(line)
	if v == "" {
		v = def
	}
	for i, opt := range options {
		if v == strconv.Itoa(i+1) || strings.EqualFold(v, opt) {
			return opt, nil
		}
	}
	return "", errors.New("invalid selection")
}
func selectStack(id string) (Stack, error) {
	if id == "" {
		r := bufio.NewReader(os.Stdin)
		var hint Stack
		for i, s := range detect() {
			fmt.Println("Detected", s.Framework)
			if i == 0 {
				hint = s
			}
		}
		lang, err := choose(r, "Language", []string{"Java", "JavaScript / TypeScript", "C#"}, hint.Language)
		if err != nil {
			return Stack{}, err
		}
		var opts []string
		for _, s := range stacks {
			if s.Language == lang {
				opts = append(opts, s.Framework)
			}
		}
		if hint.Language != lang {
			hint.Framework = opts[0]
		}
		id, err = choose(r, "Framework", opts, hint.Framework)
		if err != nil {
			return Stack{}, err
		}
	}
	for _, s := range stacks {
		if s.Framework == id {
			return s, nil
		}
	}
	return Stack{}, fmt.Errorf("unsupported framework %q", id)
}
func create(path string, data []byte) error {
	f, err := os.OpenFile(path, os.O_WRONLY|os.O_CREATE|os.O_EXCL, 0644)
	if err != nil {
		return err
	}
	_, err = f.Write(data)
	return errors.Join(err, f.Close())
}

//go:embed setup.html
var setupGuide []byte

func run(args []string) error {
	if len(args) == 0 || args[0] == "--help" {
		fmt.Println("PanelKit 1.2 | release-setup [file.html] | channel [BASE PUBLIC_KEY|on|off] | install [--no-path] | update | check-update | user NAME ROLE | init [--framework spring-boot|express|nestjs|nextjs|aspnet] [--database postgres|mysql|sqlserver|mongodb] | detect | preview | generate | prepare | serve [--oidc] [--generated] [--role viewer|editor|admin]")
		return nil
	}
	switch args[0] {
	case "install", "update", "channel", "check-update", "release-setup":
	default:
		autoCheck()
	}
	switch args[0] {
	case "release-setup":
		file := "panelkit-setup.html"
		if len(args) == 2 {
			file = args[1]
		}
		if len(args) > 2 || !strings.EqualFold(filepath.Ext(file), ".html") {
			return errors.New("usage: panelkit release-setup [file.html]")
		}
		if err := create(file, setupGuide); err != nil {
			return err
		}
		fmt.Println("Open", file, "in a browser. The checklist never asks for credentials.")
		return nil
	case "channel":
		return channelCommand(args[1:])
	case "version", "--version":
		fmt.Println(version)
		return nil
	case "install":
		return installAll(args[1:])
	case "update", "check-update":
		return updateCLI(args[0] == "check-update")
	case "user":
		return userCommand(args[1:])
	case "generate":
		return generate()
	case "serve", "prepare":
		return serve(args[0] == "prepare", args[1:])
	case "detect":
		fmt.Println(detect())
		return nil
	case "init":
		flags := flag.NewFlagSet("init", flag.ContinueOnError)
		db := flags.String("database", "", "database driver")
		id := flags.String("framework", "", "framework identifier")
		if err := flags.Parse(args[1:]); err != nil {
			return err
		}
		if flags.NArg() != 0 {
			return errors.New("unexpected arguments")
		}
		s, err := selectStack(*id)
		if err != nil {
			return err
		}
		switch *db {
		case "", "postgres", "mysql", "sqlserver", "mongodb":
		default:
			return errors.New("invalid database")
		}
		data, err := json.MarshalIndent(Config{Stack: s, Database: *db, Models: map[string]Model{"Customers": {Form: map[string]Field{"Status": {Type: "select", Options: []string{"Active", "Pending", "Inactive"}}, "Email": {Type: "email"}}}}, Theme: map[string]any{"brand": "PanelKit", "mode": "light", "accent": "#5146cd", "icons": map[string]string{"Customers": "users", "Products": "box"}}, Resources: []Resource{{"Customers", []string{"Name", "Email", "City", "Status"}}, {"Products", []string{"Product", "SKU", "Category"}}}}, "", "  ")
		if err != nil {
			return err
		}
		if err = create("panelkit.json", data); err != nil {
			return err
		}
		fmt.Println("Created panelkit.json for", s.Framework, "— run panelkit preview")
	case "preview":
		path := "panelkit.json"
		if len(args) > 1 && args[1] == "--generated" {
			path = "panelkit.generated.json"
		}
		data, err := os.ReadFile(path)
		if err != nil {
			return err
		}
		var cfg Config
		if err = json.Unmarshal(data, &cfg); err != nil {
			return err
		}
		if len(cfg.Resources) == 0 {
			return errors.New("add at least one resource")
		}
		for _, res := range cfg.Resources {
			if res.Name == "" || len(res.Fields) == 0 {
				return errors.New("each resource needs a name and fields")
			}
		}
		safe, _ := json.Marshal(cfg)
		f, err := os.CreateTemp(".", "panelkit-*.html")
		if err != nil {
			return err
		}
		_, err = f.WriteString(strings.Replace(page, "__CONFIG__", string(safe), 1))
		if err = errors.Join(err, f.Close()); err != nil {
			return err
		}
		fmt.Println("Open", f.Name(), "in your browser. Demo records reset on reload.")
	default:
		return errors.New("unknown command, try panelkit --help")
	}
	return nil
}
func main() {
	if err := run(os.Args[1:]); err != nil {
		fmt.Fprintln(os.Stderr, err)
		os.Exit(1)
	}
}
