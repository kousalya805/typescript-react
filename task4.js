function greetUser(name, title) {
    if (title === void 0) { title = "Mr./Ms."; }
    var greeting = title
        ? "Hello, ".concat(title, " ").concat(name, "!")
        : "Hello, ".concat(name, "!");
    console.log(greeting);
    return greeting;
}
greetUser("avinash reddy", "Dr.");
greetUser("kousalya reddy");
