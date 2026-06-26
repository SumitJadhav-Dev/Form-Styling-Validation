 

function data(){

    const Name = document.getElementById('Name').value;
    const Contact = document.getElementById('Contact').value;
    const Password = document.getElementById('Password').value;
    const c_password = document.getElementById('c-password').value;

    if (Name == ""){
        alert("Name Are Required")
        return false
    }

    else if(Contact.length > 10 || Contact.length < 10){
        alert(" 📞 Number Should be of 10 Digits ! Please Enter valid digit")
        return false
    }

    else if(Password.length > 4 || Password.length < 4){
        alert("Password Should be of 4 digit")
        return false
    }

    else if(Password != c_password){
        alert("Please Enter Same Password ❌")
        return false
    }

    else{
        true;
    }

    alert("Form has been Submitted Succesfully ! ✅✅")

};