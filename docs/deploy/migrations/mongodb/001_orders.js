if (!db.panelkit_migrations.findOne({_id: 1})) {
  db.createCollection("orders", {validator: {$jsonSchema: {
    bsonType: "object", required: ["_id", "title", "status"],
    properties: {
      _id: {bsonType: "string"},
      title: {bsonType: "string", minLength: 1, maxLength: 160},
      status: {enum: ["Draft", "Paid"]}
    }
  }}});
  db.panelkit_migrations.insertOne({_id:1, applied_at:new Date()});
}
