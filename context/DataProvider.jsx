import { createContext,useState } from "react";

const DataContext = createContext(null)
const DataProvide = ({children}) => {
    const[account,setAccount] = useState("");

    return (
        <DataContext.Provider value={{
            account,
            setAccount
        }}>
        {children}
        
        </DataContext.Provider>
    )
}
export default  DataProvide 