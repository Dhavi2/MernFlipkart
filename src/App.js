import './App.css'
import Header from "./component/Header/Header"
import Home from './component/Home/Home'
import { Box } from '@mui/material'
import DataProvider from "./context/DataProvider"
function App() {
  return (
    <>
      <DataProvider>
        <div  className="App">
      <Header/>
      <Box style={{marginTop:54}}> <Home/></Box>
      </div>
     { /**every think is wrapp in DataContect.Provider is childrent */}
      </DataProvider>
    </>
  )
}

export default App
