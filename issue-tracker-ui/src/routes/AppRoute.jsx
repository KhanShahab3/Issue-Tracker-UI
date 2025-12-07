
import{ BrowserRouter as Router,Routes,Route} from 'react-router-dom'
import AdminLayout from '../layouts/AdminLayout'
import Dasboard from '../pages/DashBoard';
import Project from '../pages/Project'; 


const AppRoute = () => {
    return (
        <Router>
            <Routes>
                <Route element={<AdminLayout />}>
                    <Route index element={<Dasboard/>} />
                    <Route  path='/project' element={<Project/>}/>

                </Route>
            </Routes>
        </Router>
    )
}
export default AppRoute;