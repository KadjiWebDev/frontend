import { Route } from 'react-router-dom';

import Landing from '../pages/Landing/Landing';
import Login from '../pages/Landing/Login';
import Signup from '../pages/Landing/Signup';
import OrderNow from '../pages/Landing/OrderNow';

function LandingRoutes(setLogged) {
    return (
        <>
            <Route index element={<Landing />} />
            <Route path="/order-now" element={<OrderNow />} />
            <Route path="/login" element={<Login setLogged={setLogged} />} />
            <Route path="/signup" element={<Signup setLogged={setLogged} />} />
        </>
    )
}
export default LandingRoutes