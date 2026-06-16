// // ================================================
// //  CRUD APP - jQuery + AJAX + Validation
// //  API Used: https://jsonplaceholder.typicode.com
// // ================================================

// // API base URL
// const API_URL = "https://api-database-1.onrender.com/ToDo";

// // This array holds our local copy of users
// // (JSONPlaceholder is a fake API — it won't actually save data,
// //  so we manage changes locally in this array)
// let usersList = [];

// // ================================================
// //  STEP 1: LOAD USERS WHEN PAGE IS READY
// // ================================================

// $(document).ready(function () {

//   // Load all users from API on page load
//   loadUsers();

//   // Save button click
//   $("#saveBtn").on("click", function () {
//     saveUser();
//   });

//   // Cancel button click — reset form back to "Add" mode
//   $("#cancelBtn").on("click", function () {
//     resetForm();
//   });

// });

// // ================================================
// //  STEP 2: READ — GET all users from API
// // ================================================

// function loadUsers() {
//   $("#loading").show();
//   $("#userTableBody").empty();

//   // AJAX GET request
//   $.ajax({
//     url: API_URL,
//     type: "GET",
//     success: function (data) {
//       $("#loading").hide();
//       usersList = data; // save to local array
//       renderTable(usersList);
//     },
//     error: function () {
//       $("#loading").hide();
//       showStatus("Failed to load users. Check your internet.", "error");
//     }
//   });
// }

// // ================================================
// //  STEP 3: RENDER TABLE with user data
// // ================================================

// function renderTable(users) {
//   let tbody = $("#userTableBody");
//   tbody.empty(); // clear old rows

//   if (users.length === 0) {
//     tbody.append('<tr><td colspan="6" style="text-align:center;color:#888;">No users found.</td></tr>');
//     return;
//   }

//   // Update count
//   $("#userCount").text("(" + users.length + " users)");

//   // Loop through users and add a row for each
//   for (let i = 0; i < users.length; i++) {
//     let user = users[i];

//     let row = "<tr>" +
//       "<td>" + (i + 1) + "</td>" +
//       "<td>" + user.name + "</td>" +
//       "<td>" + user.email + "</td>" +
//       "<td>" + user.phone + "</td>" +
//       "<td>" + user.address.city + "</td>" +
//       "<td>" +
//         "<button class='edit-btn' data-id='" + user.id + "'>Edit</button>" +
//         "<button class='delete-btn' data-id='" + user.id + "'>Delete</button>" +
//       "</td>" +
//     "</tr>";

//     tbody.append(row);
//   }

//   // Attach click events to Edit and Delete buttons
//   $(".edit-btn").on("click", function () {
//     let id = $(this).data("id");
//     editUser(id);
//   });

//   $(".delete-btn").on("click", function () {
//     let id = $(this).data("id");
//     deleteUser(id);
//   });
// }

// // ================================================
// //  STEP 4: VALIDATION
// // ================================================

// function validateForm() {
//   let isValid = true;

//   // Clear old errors first
//   $(".error").text("");
//   $("input").removeClass("input-error");

//   let name  = $("#userName").val().trim();
//   let email = $("#userEmail").val().trim();
//   let phone = $("#userPhone").val().trim();
//   let city  = $("#userCity").val().trim();

//   // Name check
//   if (name === "") {
//     $("#nameError").text("Name is required.");
//     $("#userName").addClass("input-error");
//     isValid = false;
//   } else if (name.length < 3) {
//     $("#nameError").text("Name must be at least 3 characters.");
//     $("#userName").addClass("input-error");
//     isValid = false;
//   }

//   // Email check (simple pattern)
//   if (email === "") {
//     $("#emailError").text("Email is required.");
//     $("#userEmail").addClass("input-error");
//     isValid = false;
//   } else if (!email.includes("@") || !email.includes(".")) {
//     $("#emailError").text("Enter a valid email address.");
//     $("#userEmail").addClass("input-error");
//     isValid = false;
//   }

//   // Phone check (only numbers, spaces, dashes allowed)
//   if (phone === "") {
//     $("#phoneError").text("Phone is required.");
//     $("#userPhone").addClass("input-error");
//     isValid = false;
//   } else if (!/^[0-9\s\-\+\(\)]+$/.test(phone)) {
//     $("#phoneError").text("Phone can only contain numbers and - + ( )");
//     $("#userPhone").addClass("input-error");
//     isValid = false;
//   }

//   // City check
//   if (city === "") {
//     $("#cityError").text("City is required.");
//     $("#userCity").addClass("input-error");
//     isValid = false;
//   }

//   return isValid;
// }

// // ================================================
// //  STEP 5: CREATE — POST new user to API
// // ================================================

// function saveUser() {
//   // Run validation first
//   if (!validateForm()) {
//     return; // stop if form has errors
//   }

//   let userId = $("#userId").val();

//   // If userId is empty → it's a new user (CREATE)
//   // If userId has a value → it's an existing user (UPDATE)

//   if (userId === "") {
//     createUser();
//   } else {
//     updateUser(userId);
//   }
// }

// function createUser() {
//   let newUser = {
//     name:  $("#userName").val().trim(),
//     email: $("#userEmail").val().trim(),
//     phone: $("#userPhone").val().trim(),
//     address: { city: $("#userCity").val().trim() }
//   };

//   // AJAX POST request
//   $.ajax({
//     url: API_URL,
//     type: "POST",
//     contentType: "application/json",
//     data: JSON.stringify(newUser),
//     success: function (response) {
//       // JSONPlaceholder returns the new user with id:101
//       // We fake a proper id so our local list works
//       response.id = Date.now(); // use timestamp as fake unique id
//       response.address = { city: newUser.address.city };

//       usersList.push(response); // add to local list
//       renderTable(usersList);
//       resetForm();
//       showStatus("User added successfully!", "success");
//     },
//     error: function () {
//       showStatus("Failed to add user. Try again.", "error");
//     }
//   });
// }

// // ================================================
// //  STEP 6: UPDATE — PUT edited user to API
// // ================================================

// function editUser(id) {
//   // Find user in local list
//   let user = null;
//   for (let i = 0; i < usersList.length; i++) {
//     if (usersList[i].id == id) {
//       user = usersList[i];
//       break;
//     }
//   }

//   if (!user) return;

//   // Fill form with user data
//   $("#userId").val(user.id);
//   $("#userName").val(user.name);
//   $("#userEmail").val(user.email);
//   $("#userPhone").val(user.phone);
//   $("#userCity").val(user.address.city);

//   // Change form title and button
//   $("#form-title").text("Edit User");
//   $("#saveBtn").text("Update User");
//   $("#cancelBtn").show();

//   // Scroll to form
//   $("html, body").animate({ scrollTop: 0 }, 300);
// }

// function updateUser(id) {
//   let updatedUser = {
//     name:  $("#userName").val().trim(),
//     email: $("#userEmail").val().trim(),
//     phone: $("#userPhone").val().trim(),
//     address: { city: $("#userCity").val().trim() }
//   };

//   // AJAX PUT request
//   $.ajax({
//     url: API_URL + "/" + id,
//     type: "PUT",
//     contentType: "application/json",
//     data: JSON.stringify(updatedUser),
//     success: function () {
//       // Update in local list
//       for (let i = 0; i < usersList.length; i++) {
//         if (usersList[i].id == id) {
//           usersList[i].name          = updatedUser.name;
//           usersList[i].email         = updatedUser.email;
//           usersList[i].phone         = updatedUser.phone;
//           usersList[i].address.city  = updatedUser.address.city;
//           break;
//         }
//       }

//       renderTable(usersList);
//       resetForm();
//       showStatus("User updated successfully!", "success");
//     },
//     error: function () {
//       showStatus("Failed to update user. Try again.", "error");
//     }
//   });
// }

// // ================================================
// //  STEP 7: DELETE — DELETE user from API
// // ================================================

// function deleteUser(id) {
//   // Simple confirm before deleting
//   let sure = confirm("Are you sure you want to delete this user?");
//   if (!sure) return;

//   // AJAX DELETE request
//   $.ajax({
//     url: API_URL + "/" + id,
//     type: "DELETE",
//     success: function () {
//       // Remove from local list
//       usersList = usersList.filter(function (user) {
//         return user.id != id;
//       });

//       renderTable(usersList);
//       showStatus("User deleted successfully!", "success");
//     },
//     error: function () {
//       showStatus("Failed to delete user. Try again.", "error");
//     }
//   });
// }

// // ================================================
// //  HELPER: Reset form back to "Add" mode
// // ================================================

// function resetForm() {
//   // Clear all input values
//   $("#userId").val("");
//   $("#userName").val("");
//   $("#userEmail").val("");
//   $("#userPhone").val("");
//   $("#userCity").val("");

//   // Clear all errors
//   $(".error").text("");
//   $("input").removeClass("input-error");

//   // Reset form title and button text
//   $("#form-title").text("Add New User");
//   $("#saveBtn").text("Save User");
//   $("#cancelBtn").hide();
// }

// // ================================================
// //  HELPER: Show status message
// // ================================================

// function showStatus(message, type) {
//   let msg = $("#statusMsg");
//   msg.text(message);
//   msg.removeClass("success error"); // remove old class
//   msg.addClass(type);              // add new class
//   msg.show();                      // make it visible

//   // Auto hide after 3 seconds
//   setTimeout(function () {
//     msg.hide();
//   }, 3000);
// }

const API_URL = "https://api-database-1.onrender.com/ToDo";

let usersList = [];

$(document).ready(function () {
  loadUsers();

  $("#saveBtn").on("click", function () {
    saveUser();
  });

  $("#cancelBtn").on("click", function () {
    resetForm();
  });
});

function loadUsers() {
  $("#loading").show();
  $("#userTableBody").empty();

  $.ajax({
    url: API_URL,
    type: "GET",
    success: function (data) {
      $("#loading").hide();
      usersList = data;
      renderTable(usersList);
    },
    error: function () {
      $("#loading").hide();
      showStatus("Failed to load users. Check your internet.", "error");
    }
  });
}

function renderTable(users) {
  let tbody = $("#userTableBody");
  tbody.empty();

  if (users.length === 0) {
    tbody.append('<tr><td colspan="6" style="text-align:center;color:#888;">No users found.</td></tr>');
    $("#userCount").text("");
    return;
  }

  $("#userCount").text("(" + users.length + " users)");

  for (let i = 0; i < users.length; i++) {
    let user = users[i];

    let row = "<tr>" +
      "<td>" + (i + 1) + "</td>" +
      "<td>" + user.name + "</td>" +
      "<td>" + user.email + "</td>" +
      "<td>" + user.phone + "</td>" +
      "<td>" + user.address.city + "</td>" +
      "<td>" +
        "<button class='edit-btn' data-id='" + user.id + "'>Edit</button>" +
        "<button class='delete-btn' data-id='" + user.id + "'>Delete</button>" +
      "</td>" +
    "</tr>";

    tbody.append(row);
  }

  $(".edit-btn").on("click", function () {
    let id = parseInt($(this).data("id"));
    editUser(id);
  });

  $(".delete-btn").on("click", function () {
    let id = parseInt($(this).data("id"));
    deleteUser(id);
  });
}

function validateForm() {
  let isValid = true;

  $(".error").text("");
  $("input").removeClass("input-error");

  let name  = $("#userName").val().trim();
  let email = $("#userEmail").val().trim();
  let phone = $("#userPhone").val().trim();
  let city  = $("#userCity").val().trim();

  if (name === "") {
    $("#nameError").text("Name is required.");
    $("#userName").addClass("input-error");
    isValid = false;
  } else if (name.length < 3) {
    $("#nameError").text("Name must be at least 3 characters.");
    $("#userName").addClass("input-error");
    isValid = false;
  }

  if (email === "") {
    $("#emailError").text("Email is required.");
    $("#userEmail").addClass("input-error");
    isValid = false;
  } else if (!email.includes("@") || !email.includes(".")) {
    $("#emailError").text("Enter a valid email address.");
    $("#userEmail").addClass("input-error");
    isValid = false;
  }

  if (phone === "") {
    $("#phoneError").text("Phone is required.");
    $("#userPhone").addClass("input-error");
    isValid = false;
  } else if (!/^[0-9\s\-\+\(\)]+$/.test(phone)) {
    $("#phoneError").text("Phone can only contain numbers and - + ( )");
    $("#userPhone").addClass("input-error");
    isValid = false;
  }

  if (city === "") {
    $("#cityError").text("City is required.");
    $("#userCity").addClass("input-error");
    isValid = false;
  }

  return isValid;
}

function saveUser() {
  if (!validateForm()) {
    return;
  }

  let userId = $("#userId").val();

  if (userId === "") {
    createUser();
  } else {
    updateUser(parseInt(userId));
  }
}

function createUser() {
  let newUser = {
    name:    $("#userName").val().trim(),
    email:   $("#userEmail").val().trim(),
    phone:   $("#userPhone").val().trim(),
    address: { city: $("#userCity").val().trim() }
  };

  $.ajax({
    url: API_URL,
    type: "POST",
    contentType: "application/json",
    data: JSON.stringify(newUser),
    success: function (response) {
      usersList.push(response);
      renderTable(usersList);
      resetForm();
      showStatus("User added successfully!", "success");
    },
    error: function () {
      showStatus("Failed to add user. Try again.", "error");
    }
  });
}

function editUser(id) {
  let user = null;

  for (let i = 0; i < usersList.length; i++) {
    if (usersList[i].id === id) {
      user = usersList[i];
      break;
    }
  }

  if (!user) return;

  $("#userId").val(user.id);
  $("#userName").val(user.name);
  $("#userEmail").val(user.email);
  $("#userPhone").val(user.phone);
  $("#userCity").val(user.address.city);

  $("#form-title").text("Edit User");
  $("#saveBtn").text("Update User");
  $("#cancelBtn").show();

  $("html, body").animate({ scrollTop: 0 }, 300);
}

function updateUser(id) {
  let updatedUser = {
    name:    $("#userName").val().trim(),
    email:   $("#userEmail").val().trim(),
    phone:   $("#userPhone").val().trim(),
    address: { city: $("#userCity").val().trim() }
  };

  $.ajax({
    url: API_URL + "/" + id,
    type: "PUT",
    contentType: "application/json",
    data: JSON.stringify(updatedUser),
    success: function (response) {
      for (let i = 0; i < usersList.length; i++) {
        if (usersList[i].id === id) {
          usersList[i] = response;
          break;
        }
      }

      renderTable(usersList);
      resetForm();
      showStatus("User updated successfully!", "success");
    },
    error: function (xhr) {
      showStatus("Failed to update user. Status: " + xhr.status, "error");
    }
  });
}

function deleteUser(id) {
  let sure = confirm("Are you sure you want to delete this user?");
  if (!sure) return;

  $.ajax({
    url: API_URL + "/" + id,
    type: "DELETE",
    success: function () {
      usersList = usersList.filter(function (user) {
        return user.id !== id;
      });

      renderTable(usersList);
      showStatus("User deleted successfully!", "success");
    },
    error: function (xhr) {
      showStatus("Failed to delete user. Status: " + xhr.status, "error");
    }
  });
}

function resetForm() {
  $("#userId").val("");
  $("#userName").val("");
  $("#userEmail").val("");
  $("#userPhone").val("");
  $("#userCity").val("");

  $(".error").text("");
  $("input").removeClass("input-error");

  $("#form-title").text("Add New User");
  $("#saveBtn").text("Save User");
  $("#cancelBtn").hide();
}

function showStatus(message, type) {
  let msg = $("#statusMsg");
  msg.text(message);
  msg.removeClass("success error");
  msg.addClass(type);
  msg.show();

  setTimeout(function () {
    msg.hide();
  }, 3000);
}