console.log("Start");

setTimeout(() => {
  console.log("Execute afte 2 sec");
}, 2000);

console.log("end");

function getUser(callback) {
  callback("Dhruvik");
}

getUser((name) => {
  console.log(name);
});

const login = new Promise((resolve, reject) => {
  let isValid = true;

  if (isValid) {
    resolve("Login Successful");
  } else {
    reject("Invalid credentials");
  }
});

login
  .then((result) => {
    console.log(result);
  })
  .catch((err) => {
    console.log(err);
  });

async function getUsers() {
  try {
    const response = await fetch("");

    const users = await response.json();

    console.log(users);
  } catch (error) {
    console.log(error);
  }
}

getUsers();
