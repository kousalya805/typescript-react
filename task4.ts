function greetUser(name: string, title: string = "Mr./Ms."): string {
  const greeting = title
    ? `Hello, ${title} ${name}!`
    : `Hello, ${name}!`;

  console.log(greeting);
  return greeting;
}

greetUser("avinash ", "Dr.");
greetUser("kousalya ");
