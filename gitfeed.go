package main

import (
	"context"
	"errors"
	"os"
	"os/exec"
	"path/filepath"
	"sync"
	"time"
)

const privateChannel = "git+https://github.com/roshansu/panelkit.git"

var channelMutex sync.Mutex
var refreshed time.Time

func gitAsset(name string, limit int64) ([]byte, error) {
	channelMutex.Lock()
	defer channelMutex.Unlock()
	cache := filepath.Join(filepath.Dir(channelFile()), "channel.git")
	if e := os.MkdirAll(cache, 0700); e != nil {
		return nil, e
	}
	ctx, cancel := context.WithTimeout(context.Background(), 60*time.Second)
	defer cancel()
	run := func(args ...string) ([]byte, error) {
		cmd := exec.CommandContext(ctx, "git", append([]string{"-c", "credential.interactive=false", "-c", "core.hooksPath=/dev/null"}, args...)...)
		cmd.Dir = cache
		cmd.Env = append(os.Environ(), "GIT_TERMINAL_PROMPT=0", "GIT_DIR="+cache)
		return cmd.Output()
	}
	if time.Since(refreshed) > 5*time.Minute {
		if _, e := os.Stat(filepath.Join(cache, "HEAD")); os.IsNotExist(e) {
			if _, e = run("init", "--bare", "--quiet"); e != nil {
				return nil, errors.New("Git is required for the private channel")
			}
		}
		if _, e := run("fetch", "--quiet", "--no-tags", "--depth=1", privateChannel[4:], "+refs/heads/channel:refs/panelkit/stable"); e != nil {
			return nil, errors.New("cannot refresh private channel; check GitHub repository access")
		}
		refreshed = time.Now()
	}
	data, e := run("cat-file", "blob", "refs/panelkit/stable:"+name)
	if e != nil || len(data) == 0 || int64(len(data)) > limit {
		return nil, errors.New("release asset missing or invalid")
	}
	return data, nil
}
