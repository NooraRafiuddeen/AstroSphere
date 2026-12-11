export type DemoUser = {
  name: string;
  username: string;
};

const pause = () => new Promise<void>((resolve) => setTimeout(resolve, 450));

export async function simulateSignIn(username: string): Promise<DemoUser> {
  await pause();
  return {
    name: username.toLowerCase() === 'maya' ? 'Maya Chen' : username,
    username,
  };
}

export async function simulateRegistration(
  name: string,
  username: string,
): Promise<DemoUser> {
  await pause();
  return { name, username };
}
