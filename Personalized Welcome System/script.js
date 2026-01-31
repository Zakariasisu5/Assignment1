function welcomeUser(name = "Guest", isMember) {
  if (isMember === true) {
    console.log(`Welcome back, VIP ${name}!`);
  } else {
    console.log(`Hello and welcome, ${name}!`);
  }
}

// 1. Member with a name
welcomeUser("Zakaria", true);


// 2. Non-member with a name
welcomeUser("Amina", false);

// 3. Member without a name (uses default "Guest")
welcomeUser(undefined, true);


// 4. Non-member without a name (uses default "Guest")
welcomeUser(undefined, false);

