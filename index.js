async function fetchUser(id) {
  await new Promise((resolve) => setTimeout(resolve, 100));
  if (id <= 0) {
    throw new Error(`Invalid user ID: ${id}`);
  }
  return { id, name: 'Alice' };
}

async function run() {
  const user = await fetchUser(-1);
  console.log(user);
}

run();
