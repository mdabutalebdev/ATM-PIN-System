// 🔹 Problem 1: ATM PIN System

// 👉 ব্যবহারকারী প্রথমে PIN দেবে।

// যদি PIN সঠিক হয় → balance দেখাবে।

// যদি ভুল হয় → ৩ বার পর্যন্ত চেষ্টা করতে পারবে।

// ৩ বার ভুল হলে → account locked দেখাবে।

function atmSecurity(pin) {
  const setPin = 35521;
  let tryUser = 0;
  for (let i = 0; i < pin.length; i++) {
    tryUser++;
    if (pin[i] === setPin) {
      console.log("your current balance = 9000 BDT");
      return;
    } else if (tryUser === 3) {
      console.log("Temporarily block your account, please try after 5 minutes");
      return;
    } else {
      console.log("Invalid Password. try again");
    }
  }
}
atmSecurity([35521]);
