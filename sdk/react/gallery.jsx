import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import * as P from "./index.js";

const rows = [
  { id: 1, name: "Moss", price: 8, group: "Leaf" },
  { id: 2, name: "Iris", price: 14, group: "Flower" },
  { id: 3, name: "Aster", price: 11, group: "Flower" },
];
function Gallery() {
  const [text, write] = useState("Hello"),
    [lines, edit] = useState(["First"]),
    [day, pick] = useState("2028-02-01"),
    [fields, change] = useState([
      { id: "a", label: "Size", type: "number" },
      { id: "b", label: "Color", type: "text" },
    ]),
    [items, move] = useState([{ id: 1, title: "Order", column: "a" }]),
    [result, report] = useState(""),
    [dialog, show] = useState(""),
    [media, update] = useState([]),
    [dark, toggle] = useState(false);
  const close = () => show("");
  return (
    <P.AdminPanel
      brand="Garden"
      tokens={{ accent: "#047857", radius: "22px", gap: "14px" }}
      icons={{ home: () => <b>◆</b> }}
      classes={{ Card: "garden" }}
      theme={dark ? "dark" : "light"}
      sidebar={
        <P.Sidebar
          active="home"
          items={[{ id: "home", label: "Home" }]}
          onSelect={report}
        />
      }
      navbar={
        <P.Navbar>
          <P.Breadcrumbs items={["Workspace", "Garden"]} />
          <P.Button onClick={() => toggle(!dark)}>Theme</P.Button>
          <output>{result}</output>
        </P.Navbar>
      }
    >
      <P.Dashboard>
        <P.StatCard title="Plants" value={3} data={[2, 1, 3]} />
        <P.Widget>
          <P.Avatar name="Jamie Ray" />
          <P.Badge value="Active" />
        </P.Widget>
      </P.Dashboard>
      <P.Tabs
        items={[
          {
            id: "a",
            label: "Catalog",
            content: (
              <P.Card>
                <P.Table
                  rows={rows}
                  columns={["name", "price"]}
                  filters={[
                    {
                      key: "group",
                      label: "Category",
                      options: ["Leaf", "Flower"],
                    },
                  ]}
                  searchable
                  sortable
                  paginated
                  pageSize={2}
                  bulkActions={[
                    {
                      label: "Send",
                      run: (rs) => report(rs.map((r) => r.name).join(",")),
                    },
                  ]}
                />
              </P.Card>
            ),
          },
          {
            id: "b",
            label: "Stats",
            content: (
              <>
                <P.Chart
                  title="Prices"
                  type="bar"
                  data={[1, 2, 3]}
                  prior={[1, 1, 1]}
                />
                <P.DonutChart
                  title="Stock"
                  data={[{ name: "Ready", n: 3, color: "green" }]}
                  onSelect={(x) => report(x.name)}
                />
              </>
            ),
          },
        ]}
      />
      <P.Widget>
        <P.Form
          onValues={(data) => report(data.get("title") + data.get("color"))}
        >
          <P.TextInput label="Title" name="title" required />
          <P.Select label="Shade" name="color" options={["Red", "Blue"]} />
          <P.TextArea label="Notes" />
          <P.Button>Save</P.Button>
        </P.Form>
        <P.FileUpload
          label="Small file"
          maxBytes={3}
          onError={report}
          onFiles={(f) => report(f[0].name)}
        />
        <P.RichTextEditor value={text} onChange={write} />
        <P.Repeater
          items={lines}
          onChange={edit}
          renderItem={(v, set, i) => (
            <P.TextInput
              aria-label={"Line " + i}
              value={v}
              onChange={(e) => set(e.target.value)}
            />
          )}
        />
      </P.Widget>
      <P.Widget>
        <P.Calendar
          value={day}
          onChange={pick}
          events={[{ date: "2028-02-29", title: "Sale" }]}
        />
        <P.Kanban
          columns={[
            { id: "a", label: "New" },
            { id: "b", label: "Done" },
          ]}
          items={items}
          onChange={move}
        />
        <P.MediaManager
          items={media}
          onUpload={(files) =>
            update(
              files.map((f) => ({
                name: f.name,
                id: f.name,
                src: URL.createObjectURL(f),
              })),
            )
          }
          onSelect={(f) => report(f.name)}
          onRemove={(f) => {
            URL.revokeObjectURL(f.src);
            update(media.filter((m) => m !== f));
          }}
        />
        <P.FormBuilder fields={fields} onChange={change} />
        <P.Form>
          <P.SchemaFields fields={fields} />
        </P.Form>
      </P.Widget>
      <P.Widget>
        {["Drawer", "Confirm", "Toast"].map((x) => (
          <P.Button key={x} onClick={() => show(x)}>
            {x}
          </P.Button>
        ))}
      </P.Widget>
      {dialog === "Drawer" && (
        <P.Drawer onClose={close}>
          <P.Alert>Review</P.Alert>
        </P.Drawer>
      )}
      {dialog === "Confirm" && (
        <P.Confirmation
          onClose={close}
          onConfirm={() => {
            report("Confirmed");
            close();
          }}
          confirmLabel="Accept"
        >
          Proceed?
        </P.Confirmation>
      )}
      {dialog === "Toast" && (
        <P.Notification onClose={close}>Updated</P.Notification>
      )}
    </P.AdminPanel>
  );
}
createRoot(document.getElementById("root")).render(<Gallery />);
