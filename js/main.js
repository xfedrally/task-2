var addBtn = document.getElementById("AddContact");
var firstName = document.getElementById("fullName");
var phoneNumber = document.getElementById("phoneNumber");
var emailAddress = document.getElementById("emailAddress");
var Address = document.getElementById("Address");
var select = document.getElementById("Group");
var favorites = document.getElementById("favorite");
var emergency = document.getElementById("emergency");
var searchInput = document.getElementById("search");
var modalElement = document.getElementById("exampleModal");
var closeBtn = document.getElementsByClassName("btn-close")[0];
var cancelBtn = document.getElementsByClassName("cancel-button")[0];

var typeColors = {
  family: "green",
  friends: "info",
  work: "primary",
  school: "warning",
  other: "secondary",
};

var contactList;

if (localStorage.getItem("Contacts") == null) {
  contactList = [];
} else {
  contactList = JSON.parse(localStorage.getItem("Contacts"));
  display();
}

function addProduct() {
  var modal = bootstrap.Modal.getInstance(modalElement);

  if (!firstName.classList.contains("is-valid")) {
    Swal.fire({
      icon: "error",
      title: "Missing Name",
      text: "Please enter a name for the contact!",
    });

    clearClass();
    return;
  } else if (!phoneNumber.classList.contains("is-valid")) {
    Swal.fire({
      icon: "error",
      title: "Invalid Phone Number",
      text: "enter a valid number",
    });

    clearClass();
    return;
  }

  if (
    emailAddress.value !== "" &&
    !emailAddress.classList.contains("is-valid")
  ) {
    Swal.fire({
      icon: "error",
      title: "Invalid Email",
      text: "Please enter a valid email!",
    });
    clearClass();
    return;
  }

  for (var i = 0; i < contactList.length; i++) {
    if (phoneNumber.value === contactList[i].phone) {
      Swal.fire({
        icon: "error",
        title: `Duplicate Phone Number`,
        text: `A contact with this phone number already exists: ${contactList[i].name}`,
      });
      return;
    }
  }

  var content = {
    name: firstName.value,
    phone: phoneNumber.value,
    email: emailAddress.value,
    address: Address.value,
    type: select.value,
    fav: favorites.checked,
    eme: emergency.checked,
  };

  contactList.push(content);
  localStorage.setItem("Contacts", JSON.stringify(contactList));

  display();
  clear();
  countTotal();
  clearClass();

  Swal.fire({
    title: "Drag me!",
    icon: "success",
    showConfirmButton: false,
    timer: 1500,
  });
  modal.hide();
}

function display() {
  cartona = "";

  for (var i = 0; i < contactList.length; i++) {
    cartona += `
                            
                                <div class="col-12 col-md-6 ">
                            <div
                                class="col-12 ms-3 p-3 bg-white col-6 mt-4 border-2 border border-secondary border-opacity-25 rounded-4">
                                <div class="d-flex gap-3">
                                    <span class="position-relative rounded-4 bg-primary py-3 px-4 text-white fw-bold fs-5">${firstLetter(
                                      i
                                    )}
                                    
                                    <div
                                            class="star position-absolute d-${
                                              contactList[i].fav
                                                ? "flex"
                                                : "none"
                                            } justify-content-center align-items-center bg-primary rounded-circle p-1">
                                            <i class="fa-solid fa-star text-white fs-7"></i>
                                        </div>
                                    <div
                                            class="emer bg-white position-absolute d-${
                                              contactList[i].eme
                                                ? "flex"
                                                : "none"
                                            } justify-content-center align-items-center bg-primary rounded-circle p-1">
                                            <i class="fa-solid fa-heart text-danger fs-7"></i>
                                        </div>
                                    
                                    </span>
                                    <div>
                                        <h3 class="fw-semibold fs-6">${
                                          contactList[i].name
                                        }</h3>
                                        <div class="d-flex align-items-center  gap-2">
                                            <div class="bg-primary bg-opacity-10 py-1 px-2 rounded-3">
                                                <i class="fa-solid fa-phone text-primary fs-7"></i>
                                            </div>
                                            <span class="text-secondary fs-7">${
                                              contactList[i].phone
                                            }</span>
                                        </div>
                                    </div>
                                </div>
                                <div class="d-${
                                  contactList[i].email == "" ? "none" : "flex"
                                } align-items-center gap-3">
                                    <div class="d-flex align-items-center bg-purple py-2 px-2 rounded-3 mt-3 mb-2 w-fit">
                                        <i class="fa-solid fa-envelope fs-7 text-purple"></i>
                                    </div>
                                    <p class="text-secondary m-0">${
                                      contactList[i].email
                                    }</p>
    
                                </div>
                                <div class="d-${
                                  contactList[i].address == "" ? "none" : "flex"
                                } align-items-center gap-3">
                                    <div
                                        class="d-flex align-items-center bg-green bg-opacity-10 py-2 px-2 rounded-3 mt-3 mb-2 w-fit">
                                        <i class="fa-solid fa-location-dot fs-7 text-green"></i>
                                    </div>
                                    <p class="text-secondary m-0">${
                                      contactList[i].address
                                    }</p>
    
                                    </div>
                                    
                                    
                                    

                                    <div class="d-flex gap-3">
                                <div class="d-${
                                  contactList[i].type == "Default"
                                    ? "none"
                                    : "block"
                                } mt-2 mb-3">
                                    <span class="bg-${
                                      typeColors[contactList[i].type]
                                    } bg-opacity-10 text-${
      typeColors[contactList[i].type]
    } p-2 rounded-3 fs-7">
    
                                        ${contactList[i].type}
                                    </span>
                                </div>



                                <div class="align-items-center d-${
                                  contactList[i].eme ? "flex" : "none"
                                }  bg-danger bg-opacity-10 fs-7 rounded-3 p-2 mt-2 mb-3">
                                <i class="fa-solid fa-heart-pulse text-danger"></i>
                                <span class="text-danger ms-2">Emergency</span>
                                </div>

                                </div>

                                



                                <div class="border-top border-1 border-secondary border-opacity-10 mt-3">
                                    <div class="d-flex justify-content-between mt-3 ">
                                        <div class="d-flex gap-2">
                                            <a href="tel:${
                                              contactList[i].phone
                                            }" class="bg-green-hover py-1 px-2 rounded-3">
                                                <i class="text-green fa-solid fa-phone"></i>
                                            </a>
                                            <a href="mailto:${
                                              contactList[i].email
                                            }" class="d-${
      contactList[i].email == "" ? "none" : "flex"
    } text-decoration-none bg-purple-hover py-1 px-2 rounded-3">
                                                <i class="text-purple fa-solid fa-envelope"></i>
                                            </a>
    
                                        </div>


                                        <div class="d-flex align-items-center gap-3 " id="toggle-star">
                                            <div onclick="starBtn(${i},this)"class="d-block star-edit rounded-3 shut ${
      contactList[i].fav ? "bg-warning bg-opacity-10" : ""
    }">
                                                <i class=" ${
                                                  contactList[i].fav
                                                    ? "fa-solid fa-star text-warning"
                                                    : "fa-regular fa-star text-secondary  text-opacity-50"
                                                }" ></i>


                                                
                                            </div>

                                            

                   
                                  <div onclick="heartBtn(${i},this)" class="d-block heart-edit rounded-3 shut ${
      contactList[i].eme ? "bg-danger bg-opacity-10" : ""
    }">
                                                <i class=" ${
                                                  contactList[i].eme
                                                    ? "fa-solid fa-heart-pulse text-danger"
                                                    : "fa-regular fa-heart text-secondary  text-opacity-50"
                                                } bg-toggle" ></i>
                                            </div>



    
                                           
                                            <div  onclick="update(${i})" class="pen-edit rounded-3" id="edit-btn" data-bs-toggle="modal" data-bs-target="#exampleModal">
                                                <i class="fa-solid fa-pen text-secondary "></i>
                                            </div>



                                            <div class="delete-edit rounded-3 me-3" onclick="deleteContact(${i})">
                                                <i class="fa-solid fa-trash text-secondary" ></i>
                                            </div>
    
                                        </div>
                                    </div>
                                </div>
                            </div>
                            </div>
                            
                            `;
  }
  if (cartona == "") {
    cartona = `<div class="bg-danger p-2 text-center text-black fw-bold fs-3 mt-3">No contacts</div>`;
  }
  updateFavoriteBox();
  displayEmergency();
  countTotal();
  displayFavorite();
  updateEmergencyBox();
  dy();

  document.getElementById("cards").innerHTML = cartona;
}

function starBtn(index) {
  contactList[index].fav = !contactList[index].fav;
  localStorage.setItem("Contacts", JSON.stringify(contactList));
  displayFavorite();
  display();
}

function heartBtn(index) {
  contactList[index].eme = !contactList[index].eme;
  localStorage.setItem("Contacts", JSON.stringify(contactList));
  display();
  displayEmergency();
}

function displayEmergency() {
  var cartona = "";

  for (var i = 0; i < contactList.length; i++) {
    if (contactList[i].eme === true) {
      cartona += `
        <div class="bg-secondary bg-opacity-10 d-flex gap-2 p-2 rounded-4 heart-edit">
                                            <span class="rounded-4 bg-danger py-2 px-3 text-white fw-bold fs-5">${firstLetter(i)}</span>
                                            <div class="row align-items-center justify-content-between gap-2">
                                                <h4 class="fw-medium fs-8 m-0">${contactList[i].name}</h4>
                                                <span class="text-secondary fs-8">${contactList[i].phone}</span>
                                            </div>
                                            <a href="tel:${contactList[i].phone}" class="bg-danger bg-opacity-10 p-2 rounded-3 danger-edit">

                                                <i class="fa-solid fa-phone text-danger fs-6"></i>
                                            </a>
                                        </div>
      `;
    }
  }
  if (cartona == "") {
    cartona = `<div class="bg-danger p-2 text-center text-black fw-bold fs-3 mt-3">No contacts</div>`;
  }

  document.getElementById("eme").innerHTML = cartona;
}

function displayFavorite() {
  var cartona = "";

  for (var i = 0; i < contactList.length; i++) {
    if (contactList[i].fav === true) {
      cartona += `
        <div class="fav-edit bg-secondary bg-opacity-10 d-flex gap-2 p-2 rounded-4 mb-2">
          <span class="rounded-4 bg-primary py-2 px-3 text-white fw-bold fs-5">${firstLetter(i)}</span>
          <div class="row align-items-center justify-content-between gap-2">
            <h4 class="fw-medium fs-8 m-0">${contactList[i].name}</h4>
            <span class="text-secondary fs-8">${contactList[i].phone}</span>
          </div>
          <a  href="tel:${contactList[i].phone}" class="bg-green p-2 rounded-3 green-edit">
            <i class="fa-solid fa-phone text-green fs-6"></i>
          </a>
        </div>
      `;
    }
  }
  if (cartona == "") {
    cartona = `<div class="bg-danger p-2 text-center text-black fw-bold fs-3 mt-3">No contacts</div>`;
  }

  document.getElementById("right-top").innerHTML = cartona;
}

function clear() {
  firstName.value = null;
  phoneNumber.value = null;
  emailAddress.value = null;
  Address.value = null;
  select.value = "Default";
  favorites.checked = null;
  emergency.checked = null;
}

function deleteContact(index) {
  Swal.fire({
    title: "Delete Contact?",
    text: `Are you sure you want to delete ${contactList[index].name}? This action cannot be undone.`,
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#DC2626",
    cancelButtonColor: "#6B7280",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      contactList.splice(index, 1);
      display();
      localStorage.setItem("Contacts", JSON.stringify(contactList));
      clear();
      Swal.fire({
        title: "Deleted!",
        text: "Your file has been deleted.",
        icon: "success",
        showConfirmButton: false,
        timer: 1500,
      });
    }
  });
}

function dy() {
  var tot = `
      <h2 class="fs-2 fw-bold m-0">All Contacts</h2>
      <p class="text-secondary ">Manage and organize your ${contactList.length} contacts</p>
    `;
  document.getElementById("dy-h2").innerHTML = tot;
}
dy();

function countTotal() {
  var tot = `
      <span class="text-secondary fs-7 fw-medium">TOTAL</span>
      <span class="fs-4 fw-bolder">${contactList.length}</span>
    `;
  document.getElementsByClassName("tot")[0].innerHTML = tot;
}

function countFavorite() {
  var favCount = 0;

  for (var i = 0; i < contactList.length; i++) {
    if (contactList[i].fav === true) {
      favCount++;
    }
  }

  return favCount;
}

function updateFavoriteBox() {
  var count = countFavorite();

  var favHTML = `
    <span class="text-secondary fs-7 fw-medium">Favorites</span>
    <span class="fs-4 fw-bolder">${count}</span>
  `;

  document.getElementsByClassName("fav")[0].innerHTML = favHTML;
}

function countEmergency() {
  var favCount = 0;

  for (var i = 0; i < contactList.length; i++) {
    if (contactList[i].eme === true) {
      favCount++;
    }
  }

  return favCount;
}

function updateEmergencyBox() {
  var count = countEmergency();

  var favHTML = `
   <span class="text-secondary fs-7 fw-medium">Emergency</span>
                                <span class="fs-4 fw-bolder">${count}</span>
  `;

  document.getElementsByClassName("emer")[0].innerHTML = favHTML;
}

var index = null;
var mode = "";

function update(Updateindex) {
  index = Updateindex;
  mode = "update";
  firstName.value = contactList[index].name;
  phoneNumber.value = contactList[index].phone;
  emailAddress.value = contactList[index].email;
  Address.value = contactList[index].address;
  select.value = contactList[index].type;
  favorites.checked = contactList[index].fav;
  emergency.checked = contactList[index].eme;
  document.getElementById("saveContact").innerHTML = "Submit";
}

function updateSubmit() {
  contactList[index].name = firstName.value;
  contactList[index].phone = phoneNumber.value;
  contactList[index].email = emailAddress.value;
  contactList[index].address = Address.value;
  contactList[index].type = select.value;
  contactList[index].fav = favorites.checked;
  contactList[index].eme = emergency.checked;
  localStorage.setItem("Contacts", JSON.stringify(contactList));
  display();
  var modal = bootstrap.Modal.getInstance(modalElement);
  modal.hide();

  Swal.fire({
    title: "Updated!",
    text: "Contact has been updated successfully.",
    icon: "success",
    showConfirmButton: false,
    timer: 1500,
  });

  mode = "";
  document.getElementById(
    "saveContact"
  ).innerHTML = `<i class="fa-solid fa-check"></i>Save Contact`;
  clear();
  clearClass();
}

function addOrUpdate() {
  if (mode === "update") {
    updateSubmit();
  } else {
    addProduct();
  }
}
document.getElementById("saveContact").addEventListener("click", addOrUpdate);

function search() {
  var word = searchInput.value;
  cartona = "";
  for (var i = 0; i < contactList.length; i++) {
    if (
      contactList[i].name.toLowerCase().includes(word.toLowerCase()) ||
      contactList[i].phone.includes(word) ||
      contactList[i].email.toLowerCase().includes(word.toLowerCase()) ||
      contactList[i].address.toLowerCase().includes(word.toLowerCase())
    ) {
      cartona += `
                            
                                <div class="col-12 col-md-6 ">
                            <div
                                class="col-12 ms-3 p-3 bg-white col-6 mt-4 border-2 border border-secondary border-opacity-25 rounded-4">
                                <div class="d-flex gap-3">
                                    <span class="position-relative rounded-4 bg-primary py-3 px-4 text-white fw-bold fs-5">A
                                    
                                    <div
                                            class="star position-absolute d-${
                                              contactList[i].fav
                                                ? "flex"
                                                : "none"
                                            } justify-content-center align-items-center bg-primary rounded-circle p-1">
                                            <i class="fa-solid fa-star text-white fs-7"></i>
                                        </div>
                                    
                                    </span>
                                    <div>
                                        <h3 class="fw-semibold fs-6">${
                                          contactList[i].name
                                        }</h3>
                                        <div class="d-flex align-items-center  gap-2">
                                            <div class="bg-primary bg-opacity-10 py-1 px-2 rounded-3">
                                                <i class="fa-solid fa-phone text-primary fs-7"></i>
                                            </div>
                                            <span class="text-secondary fs-7">${
                                              contactList[i].phone
                                            }</span>
                                        </div>
                                    </div>
                                </div>
                                <div class="d-${
                                  contactList[i].email == "" ? "none" : "flex"
                                } align-items-center gap-3">
                                    <div class="d-flex align-items-center bg-purple py-2 px-2 rounded-3 mt-3 mb-2 w-fit">
                                        <i class="fa-solid fa-envelope fs-7 text-purple"></i>
                                    </div>
                                    <p class="text-secondary m-0">${
                                      contactList[i].email
                                    }</p>
    
                                </div>
                                <div class="d-${
                                  contactList[i].address == "" ? "none" : "flex"
                                } align-items-center gap-3">
                                    <div
                                        class="d-flex align-items-center bg-green bg-opacity-10 py-2 px-2 rounded-3 mt-3 mb-2 w-fit">
                                        <i class="fa-solid fa-location-dot fs-7 text-green"></i>
                                    </div>
                                    <p class="text-secondary m-0">${
                                      contactList[i].address
                                    }</p>
    
                                    </div>
                                    
                                    
                                    


                                <div class="d-${
                                  contactList[i].type == "Default"
                                    ? "none"
                                    : "block"
                                } mt-2 mb-3">
                                    <span class="bg-${
                                      typeColors[contactList[i].type]
                                    } bg-opacity-10 text-${
        typeColors[contactList[i].type]
      } p-2 rounded-3 fs-7">
    
                                        ${contactList[i].type}
                                    </span>
                                </div>

                                



                                <div class="border-top border-1 border-secondary border-opacity-10 mt-3">
                                    <div class="d-flex justify-content-between mt-3 ">
                                        <div class="d-flex gap-2">
                                            <div class="bg-green-hover py-1 px-2 rounded-3">
                                                <i class="text-green fa-solid fa-phone"></i>
                                            </div>
                                            <div class="d-${
                                              contactList[i].email == ""
                                                ? "none"
                                                : "flex"
                                            } bg-purple-hover py-1 px-2 rounded-3">
                                                <i class="text-purple fa-solid fa-envelope"></i>
                                            </div>
    
                                        </div>
                                        <div class="d-flex align-items-center gap-3 " id="toggle-star">
                                            <div onclick="starBtn(${i},this)" class="d-block star-edit rounded-3 shut ${
        contactList[i].fav ? "bg-warning bg-opacity-10" : ""
      }">
                                                <i class="${
                                                  contactList[i].fav
                                                    ? "fa-solid fa-star text-warning"
                                                    : "fa-regular fa-star text-secondary  text-opacity-50"
                                                } bg-toggle" ></i>
                                            </div>

                   
                                  <div onclick="heartBtn(${i},this)" class="d-block heart-edit rounded-3 shut ${
        contactList[i].eme ? "bg-danger bg-opacity-10" : ""
      }">
                                                <i class=" ${
                                                  contactList[i].eme
                                                    ? "fa-solid fa-heart-pulse text-danger"
                                                    : "fa-regular fa-heart text-secondary  text-opacity-50"
                                                } bg-toggle" ></i>
                                            </div>



    
                                           
                                            <div  onclick="update(${i})" class="pen-edit rounded-3" id="edit-btn" data-bs-toggle="modal" data-bs-target="#exampleModal">
                                                <i class="fa-solid fa-pen text-secondary "></i>
                                            </div>



                                            <div class="delete-edit rounded-3 me-3" onclick="deleteContact(${i})">
                                                <i class="fa-solid fa-trash text-secondary" ></i>
                                            </div>
    
                                        </div>
                                    </div>
                                </div>
                            </div>
                            </div>
                            
                            `;
    }
  }
  document.getElementById("cards").innerHTML = cartona;
}

function RGX(element) {
  var valid = {
    fullName: /^[A-Za-z\u0600-\u06FF\s]{2,50}$/,
    phoneNumber: /^(010|011|012|015)[0-9]{8}$|^\+20(10|11|12|15)[0-9]{8}$/,
    emailAddress: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  };

  if (element.value == "") {
    return true;
  }

  if (valid[element.id].test(element.value) == true) {
    element.classList.add("is-valid");
    element.classList.remove("is-invalid");
    element.nextElementSibling.classList.add("d-none");
  } else {
    element.classList.add("is-invalid");
    element.classList.remove("is-valid");
    element.nextElementSibling.classList.remove("d-none");
  }

  if (element.value == "") {
    element.classList.remove("is-invalid");
    element.classList.remove("is-valid");
    element.nextElementSibling.classList.add("d-none");
  }
}

function clearClass() {
  fullName.classList.remove("is-valid", "is-invalid");
  phoneNumber.classList.remove("is-valid", "is-invalid");
  emailAddress.classList.remove("is-valid", "is-invalid");
}

closeBtn.addEventListener("click", function () {
  mode = "";
  clear();
  clearClass();
  document.getElementById("saveContact").innerHTML = "save contact";
});

cancelBtn.addEventListener("click", function () {
  mode = "";
  clear();
  clearClass();
  document.getElementById("saveContact").innerHTML = "save contact";
});

function firstLetter(index) {
  var char = contactList[index].name[0];
  if (contactList[index].name.includes(" ")) {
    char = contactList[index].name.split(" ");
    char = char[0][0] + char[1][0];
  }
  return char;
}
