let Users = [];

Users = JSON.parse(localStorage.getItem("ls_users")) || [];

bindUserDetails(Users);

function onClickSubmit() {
    debugger;
    let User = new Object();
    User.Name = document.getElementById("txtName").value;
    User.Phone = document.getElementById("txtPhoneNo").value;
    User.Password = document.getElementById("txtPassword").value;
    User.Type = document.getElementById("txtType").value;
    Users.push(User);
    
    localStorage.setItem("ls_users", JSON.stringify(Users));
    bindUserDetails(Users);
    document.getElementById("divSubmit").innerHTML = "Saves Successfully"
}


function bindUserDetails(usrs = []) {

    if (usrs.length > 0) {
        let content = "";
        for (i = 0; i < usrs.length; i++) {
            content += ` <div class="box box1">
                Name: ${usrs[i].Name}<br>
                Mobile: ${usrs[i].Phone}<br>
                Type: ${usrs[i].Type}
            </div>`

        }
        document.getElementById("divContainer").innerHTML=content
          console.log(content);
    }

  
}