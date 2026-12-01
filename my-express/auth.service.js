

export async function register(email, password){
    const user = await authRepo.findUserByEmail(email);
    if (!user) throw new Error("Invalid Email or Password");

    // const hashedPassword = 
}