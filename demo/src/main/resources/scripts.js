function userList() {
   $.ajax({
      url: 'http://localhost:8080/api/users',
      type: 'GET',
      dataType: 'json',
      success: function (users) {
         userListSuccess(users);
      },
      error: function (request, message, error) {
         handleException(request, message, error);
      }
   });
}

function userListSuccess(users) {
   $.each(users, function (index, user) {
      userAddRow(user);
   });
}

function userAddRow(user) {
   if ($("#userTable tbody").length == 0) {
      $("#userTable").append("<tbody></tbody>");
   }
   $("#userTable tbody").append(

      userBuildTableRow(user));
}

function userBuildTableRow(user) {

   return "<tr>" +
      "<td>" + user.id + "</td>" +
      "<td>" + user.firstname + "</td>" +
      "<td>" + user.lastname + "</td>" +
      "<td><button type='button' class='btn btn-primary' onclick='deleteByIdClick("+user.id+");'> DELETE </button></td>"+
      "<td><button type='button' class='btn btn-primary' onclick='changeByIdClick("+user.id+");'> UPDATE </button></td>"+
      "</tr>";
}

function handleException(request, message, error) {
   let msg = "";
   msg += "Code: " + request.status + "\n";
   msg += "Text: " + request.statusText + "\n";
   if (request.responseJSON != null) {
      msg += "Message" + request.responseJSON.Message + "\n";
   }
   alert(msg);
}

function formClear() {
   $("#firstname").val("");
   $("#lastname").val("");
}

function updateClick() {
   const User = {};
   User.firstname = $("#firstname").val();
   User.lastname = $("#lastname").val();
   userAdd(User);
}

function userAdd(user) {
   $.ajax({
      url: "http://localhost:8080/api/users",
      type: 'POST',
      contentType: "application/json;charset=utf-8",
      data: JSON.stringify(user),
      success: function (user) {
         userAddSuccess(user);
      },
      error: function (request, message, error) {
         handleException(request, message, error);
      }
   });
}

function deleteAllClick() {
   $.ajax({
      url: 'http://localhost:8080/api/users',
      type: 'DELETE',
      success: function () {
         userDeleteSuccess();
      },
      error: function (request, message, error) {
         handleException(request, message, error);
      }
   });
}

function userDeleteSuccess() {
   $("#userTable tbody").remove();
}

function userAddSuccess(user) {
   userAddRow(user);
   formClear();
}

function refreshAll(users){
    userDeleteSuccess();
    userListSuccess(users);
}

function setLastNameClick(){
    $.ajax({
          url: 'http://localhost:8080/api/users/lastname',
          type: 'PUT',
          dataType: 'json',
          success: function (users) {
            refreshAll(users);
          },
          error: function (request, message, error) {
             handleException(request, message, error);
          }
       });
}
function deleteByIdClick(Id){
    deleteById(Id);
}

function deleteById(Id){
    $.ajax({
        url: 'http://localhost:8080/api/users/delete/'+Id,
        type: 'DELETE',
                      success: function () {
                            userDeleteSuccess();
                            userList();
                      },
                      error: function (request, message, error) {
                         handleException(request, message, error);
                      }
                   });
}
function changeByIdClick(Id){
    const User = {};
    User.firstname = $("#firstname").val();
    User.lastname = $("#lastname").val();
    changeById(User, Id);
}
function changeById(user, Id){

    $.ajax({
            url: 'http://localhost:8080/api/users/'+Id,
            type: 'PUT',
            contentType: "application/json;charset=utf-8",
            data: JSON.stringify(user),
                          success: function () {
                            formClear();
                            userDeleteSuccess();
                            userList();
                          },
                          error: function (request, message, error) {
                             handleException(request, message, error);
                          }
                       });
}