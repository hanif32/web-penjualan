import { IUser } from "../../type";
import { getCookies } from "../../../lib/server-cookies";
import { BASE_API_URL, BASE_IMAGE_PROFILE } from "@/global";
import { get } from "../../../lib/api-bridge";
import Image from "next/image";
import Search from "./search";
import AddUser from "./addUser";
import EditUser from "./editUser";
import DeleteUser from "./deleteUser";

const getUser = async (search: string): Promise<IUser[]> => {
    try {
        const TOKEN = await getCookies("token");
        const url = `${BASE_API_URL}/user?search=${encodeURIComponent(search)}`;
        const { data } = await get(url, TOKEN);
        return data?.status ? data.data : [];
    } catch (error) {
        console.log(error);
        return [];
    }
};

const UserPage = async ({ searchParams }: { searchParams: { [key: string]: string | string[] | undefined } }) => {
    const search = searchParams.search ? searchParams.search.toString() : "";
    const users: IUser[] = await getUser(search);

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            {/* Top Navigation Bar */}
            <header className="bg-white shadow-sm sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex items-center">
                            <div className="flex-shrink-0 flex items-center">
                                <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" className="text-black">
                                    <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.59 1.6-1.3 3.12-2.53 4.08zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                                </svg>
                                <span className="text-gray-900 font-medium ml-3">Upple Admin</span>
                            </div>
                            <nav className="hidden md:ml-8 md:flex md:space-x-8">
                                <a href="#" className="border-b-2 border-black text-gray-900 inline-flex items-center px-1 pt-1 text-sm font-medium">
                                    Users
                                </a>
                            </nav>
                        </div>
                        <div className="flex items-center">
                            <div className="flex-shrink-0">
                                <div className="relative">
                                    <button className="bg-gray-100 p-1 rounded-full text-gray-600 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-300">
                                        <span className="sr-only">View notifications</span>
                                        <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                                        </svg>
                                    </button>
                                    <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
                                </div>
                            </div>
                            <div className="ml-4 flex items-center md:ml-6">
                                <div className="flex items-center">
                                    <div className="text-sm text-gray-500 mr-4 hidden md:block">
                                        admin@Upple.com
                                    </div>
                                    <button className="bg-gray-800 flex text-sm rounded-full focus:outline-none focus:ring-2 focus:ring-gray-500">
                                        <span className="sr-only">Open user menu</span>
                                        <div className="h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600">
                                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                                            </svg>
                                        </div>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1">
                <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                    {/* Page Header */}
                    <div className="pb-5 border-b border-gray-200 sm:flex sm:items-center sm:justify-between mb-8">
                        <div>
                            <h1 className="text-3xl font-medium text-gray-900">People</h1>
                            <p className="mt-2 text-sm text-gray-500">
                                Manage Upple ID users and their roles in the system
                            </p>
                        </div>
                        <div className="mt-4 flex sm:mt-0 sm:ml-4 gap-2">
                            <Search url="/manager/user" search={search} />
                            <AddUser />
                        </div>
                    </div>

                    {/* User Count Summary */}
                    <div className="bg-white overflow-hidden shadow rounded-lg mb-8">
                        <div className="px-4 py-5 sm:p-6">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="px-4 py-3 bg-gray-50 rounded-lg">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-sm font-medium text-gray-500">Total Users</p>
                                            <p className="text-2xl font-semibold text-gray-900">{users.length}</p>
                                        </div>
                                        <div className="bg-blue-100 p-2 rounded-lg">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                                            </svg>
                                        </div>
                                    </div>
                                </div>

                                <div className="px-4 py-3 bg-gray-50 rounded-lg">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-sm font-medium text-gray-500">Managers</p>
                                            <p className="text-2xl font-semibold text-gray-900">{users.filter(user => user.role === "MANAGER").length}</p>
                                        </div>
                                        <div className="bg-purple-100 p-2 rounded-lg">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                            </svg>
                                        </div>
                                    </div>
                                </div>

                                <div className="px-4 py-3 bg-gray-50 rounded-lg">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-sm font-medium text-gray-500">Users</p>
                                            <p className="text-2xl font-semibold text-gray-900">{users.filter(user => user.role === "CASHIER").length}</p>
                                        </div>
                                        <div className="bg-green-100 p-2 rounded-lg">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                                            </svg>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* User List */}
                    {users.length === 0 ? (
                        <div className="bg-white shadow overflow-hidden rounded-lg p-10 text-center">
                            <div className="max-w-md mx-auto">
                                <div className="flex justify-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                                    </svg>
                                </div>
                                <h3 className="mt-6 text-xl font-medium text-gray-900">No users found</h3>
                                <p className="mt-2 text-sm text-gray-500">
                                    We couldn't find any users matching your search criteria. Please try adjusting your search or add a new user.
                                </p>
                                <div className="mt-6">
                                    <AddUser />
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {users.map((user, index) => (
                                <div
                                    key={`user-${index}`}
                                    className="bg-white rounded-xl shadow hover:shadow-lg transition-all duration-200 overflow-hidden"
                                >
                                    {/* Foto Profil */}
                                    <div className="flex justify-center mt-6">
                                        <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-md">
                                            <Image
                                                width={96}
                                                height={96}
                                                src={`${BASE_IMAGE_PROFILE}/${user.profile_picture}`}
                                                className="w-full h-full object-cover"
                                                alt={`${user.name}'s profile picture`}
                                                unoptimized
                                            />
                                        </div>
                                    </div>

                                    {/* Role Badge */}
                                    {/* {user.role === "MANAGER" && (
                                        <div className="absolute bg-white text-black text-xs font-bold uppercase px-3 py-1 rounded-full shadow top-4 right-4">
                                            Manager
                                        </div>
                                    )} */}

                                    {/* Konten */}
                                    <div className="px-6 pb-6 pt-4 text-center">
                                        <h3 className="text-lg font-semibold text-gray-900">{user.name}</h3>
                                        <div className="flex justify-center items-center text-gray-600 text-sm mt-1">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                            </svg>
                                            {user.email}
                                        </div>

                                        {/* Akses */}
                                        <div className="mt-3">
                                            <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${user.role === "MANAGER"
                                                    ? "bg-black text-white"
                                                    : "bg-gray-100 text-gray-800"
                                                }`}>
                                                {user.role === "MANAGER" ? "Admin Access" : "Store Access"}
                                            </span>
                                        </div>

                                        {/* Tombol Aksi */}
                                        <div className="flex justify-center items-center space-x-2 mt-4">
                                            <EditUser selectedUser={user} />
                                            <DeleteUser selectedUser={user} />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Pagination */}
                    {users.length > 0 && (
                        <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6 mt-8 rounded-lg shadow-sm">
                            <div className="flex-1 flex justify-between sm:hidden">
                                <a href="#" className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
                                    Previous
                                </a>
                                <a href="#" className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
                                    Next
                                </a>
                            </div>
                            <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                                <div>
                                    <p className="text-sm text-gray-700">
                                        Showing <span className="font-medium">1</span> to <span className="font-medium">{users.length}</span> of{" "}
                                        <span className="font-medium">{users.length}</span> results
                                    </p>
                                </div>
                                <div>
                                    <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                                        <a href="#" className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50">
                                            <span className="sr-only">Previous</span>
                                            <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                                                <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                                            </svg>
                                        </a>
                                        <a href="#" aria-current="page" className="z-10 bg-black border-black text-white relative inline-flex items-center px-4 py-2 border text-sm font-medium">
                                            1
                                        </a>
                                        <a href="#" className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50">
                                            2
                                        </a>
                                        <a href="#" className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50">
                                            <span className="sr-only">Next</span>
                                            <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                                                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                                            </svg>
                                        </a>
                                    </nav>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </main>

            {/* Footer */}
            <footer className="bg-white border-t border-gray-200">
                <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col items-center md:flex-row md:justify-between">
                        <div className="flex items-center">
                            <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" className="text-black">
                                <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.59 1.6-1.3 3.12-2.53 4.08zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                            </svg>
                            <span className="ml-2 text-sm text-gray-500">© 2025 Upple Inc. All rights reserved.</span>
                        </div>
                        <div className="mt-4 md:mt-0">
                            <div className="flex space-x-6">
                                <a href="#" className="text-gray-400 hover:text-gray-500">
                                    <span className="sr-only">Privacy</span>
                                    <span className="text-sm">Privacy Policy</span>
                                </a>
                                <a href="#" className="text-gray-400 hover:text-gray-500">
                                    <span className="sr-only">Terms</span>
                                    <span className="text-sm">Terms of Service</span>
                                </a>
                                <a href="#" className="text-gray-400 hover:text-gray-500">
                                    <span className="sr-only">Support</span>
                                    <span className="text-sm">Support</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default UserPage;