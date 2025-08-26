Config.appid = "wbPracticalTest";
Config.version = "1";
Config.title = "wbPracticalTest";

Config.tables["wbPracticalTest.people"] = "id;name";
Config.tables["wbPracticalTest.tasks"] = "id;name";

function main() {
  Toolbar.setTitle("TimeSheet App");
  initData();
  List.addButton("People", "showEvent('people')", "new");
  List.addButton("Tasks", "showEvent('tasks')", "list");
  List.show();
}


function showEvent(table) {
  if (table == "people") {
    Toolbar.setTitle("People");
    List.addButton("New", "newEvent('people')", "new");
    var people = Query.select("wbPracticalTest.people");
    for (var i = 0; i < people.length; i++) {
      var p = people[i];
      List.addItem(p.name, "viewEvent({p.id}, 'people')");
    }
  } else if (table == "tasks") {
    Toolbar.setTitle("Tasks");
    List.addButton("New", "newEvent('tasks')", "new");
    var tasks = Query.select("wbPracticalTest.tasks");
    for (var i = 0; i < tasks.length; i++) {
      var p = tasks[i];
      List.addItem(p.name, "viewEvent({p.id}, 'tasks')");
    }
  }
  List.show();

}

function newEvent(table) {
  var id = Date.now();

  if (table == "people") {
    Toolbar.setTitle("Add new People");
    List.addTextBox("newPerson", "Name");
    List.addButton("Save", "saveEvent({id},{true},'people')", "save");
    List.show();
  } else if (table == "tasks") {
    Toolbar.setTitle("Add new Task");
    List.addTextBox("newTask", "Name");
    List.addButton("Save", "saveEvent({id},{true},'tasks')", "save");
    List.show();
  }
}

function saveEvent(id, isNewPerson, table) {
  if (table == "people") {
    if (isNewPerson) {
      var newPerson = List.getValue("newPerson");
      Query.insert("wbPracticalTest.people", {
        id: id,
        name: newPerson
      })
      App.alert("Person Added!");
      return timeOut();
    }

    var newName = List.getValue("personName");
    if (!newName && isNewPerson) {
      App.alert("Name required!");
      return;
    }
    Query.updateId("wbPracticalTest.people", id, "name", newName);
    App.alert("Person updated!");
    return timeOut();
  } else if (table == "tasks") {
    if (isNewPerson) {
      var newTask = List.getValue("newTask");
      Query.insert("wbPracticalTest.tasks", {
        id: id,
        name: newTask
      })
      App.alert("Task Added!");
      return timeOut();
    }
    var newTask = List.getValue("taskName");
    if (!newTask && isNewPerson) {
      App.alert("Name required!");
      return;
    }
    Query.updateId("wbPracticalTest.tasks", id, "name", newTask);
    App.alert("Task updated!");
    return timeOut();
  }

}




function viewEvent(id, table) {

  if (table == "people") {
    var people = Query.selectId("wbPracticalTest.people", id);
    Toolbar.setTitle("Person Details");

    if (people != null) {
      var id = people.id;
      var name = people.name;
      List.addItem(name);
      List.addButton("Edit", "editEvent({id},{name},'people')", "edit");
      List.addButton("Delete", "deleteEvent({id},'people')", "delete");
    } else {
      List.addItem("Invalid!")
    }

  } else if (table == "tasks") {
    var tasks = Query.selectId("wbPracticalTest.tasks", id);
    Toolbar.setTitle("Task Details");

    if (tasks != null) {
      var id = tasks.id;
      var name = tasks.name;
      List.addItem(name);
      List.addButton("Edit", "editEvent({id},{name},'tasks')", "edit");
      List.addButton("Delete", "deleteEvent({id},'tasks')", "delete");
    } else {
      List.addItem("Invalid!")
    }
  }

  List.show();

}


function editEvent(id, name, table) {
  if (table == "people") {
    Toolbar.setTitle("Edit Person");
    List.addTextBox("personName", "Name", name);
    List.addButton("Save", "saveEvent({id},{false},'people')", "save");
  } else if (table == "tasks") {
    Toolbar.setTitle("Edit Task");
    List.addTextBox("taskName", "Name", name);
    List.addButton("Save", "saveEvent({id},{false},'tasks')", "save");
  }
  List.show();
}


function deleteEvent(id, table) {
  if (table == "people") {
    Query.deleteId("wbPracticalTest.people", id);
    App.alert("Item Deleted!");
    return timeOut();
  } else if (table == "tasks") {
    Query.deleteId("wbPracticalTest.tasks", id);
    App.alert("Item Deleted!");
    return timeOut();
  }
}


function initData() {
  var people = Query.select("wbPracticalTest.people", "id");
  if (people.length === 0) {
    Query.insert("wbPracticalTest.people", {
      id: 1,
      name: "Anton"
    });
    Query.insert("wbPracticalTest.people", {
      id: 2,
      name: "Justin"
    });
  }

  var tasks = Query.select("wbPracticalTest.tasks", "id");
  if (tasks.length === 0) {
    Query.insert("wbPracticalTest.tasks", {
      id: 1,
      name: "Development"
    });
    Query.insert("wbPracticalTest.tasks", {
      id: 2,
      name: "Sales"
    });
  }

}

function timeOut() {
  setTimeout(function () {
    main();
  }, 1000);
}

function leftPane() {}