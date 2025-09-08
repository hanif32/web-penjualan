import { ReactNode } from "react";
import Navbar from "./navbar"; // Huruf besar di awal

type MenuType = {
   id: string,
   icon: ReactNode,
   path: string,
   label: string
};

type ManagerProp = {
   children: ReactNode,
   id: string,
   title: string,
   userList: MenuType[]
};

const UserTemplate = ({ children, id, title, userList }: ManagerProp) => {
   return (
       <div className="w-full min-h-dvh bg-slate-50">
           <Navbar userList={userList} title={title} id={id}>
               {children}
           </Navbar>
       </div>
   );
};

export default UserTemplate;
