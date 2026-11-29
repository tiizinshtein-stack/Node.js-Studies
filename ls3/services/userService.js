import {createUser, getAllUsers, getUserById, deleteUser, updateUser} from "../dal/crud/userCrud.js";

export const createUserService = async (userData) => {
    try {
        const newUser = await createUser(userData);
        return newUser;
    } catch (error) {
        throw error;
    }
};

export const getAllUsersService = async () => {
    try {
        const users = await getAllUsers();
        return users;
    } catch (error) {
        throw error;
    }
};

export const getUserByIdService = async (userId) => {
    try {
        const user = await getUserById(userId);
        return user;
    } catch (error) {
        throw error;
    }
};

export const updateUserService = async (userId, updatedData) => {
    try {
        const updatedUser = await updateUser(userId, updatedData);
        return updatedUser;
    } catch (error) {
        throw error;
    }
};

export const deleteUserService = async (userId) => {
    try {
        await deleteUser(userId);
        return { message: "User deleted successfully" };
    } catch (error) {
        throw error;
    }
};
