import React from "react";
import{
    Browser as Router,
    Switch,
    Route,
    Link
} from 'react-router-dom';

// trong vi du này gồm 3 page tương ứng 3 function based components
export default function BasicExample(){
    return(
        <Router>
            <div>
                <ul>
                    <li>
                        <Link to='/'>Home</Link>
                    </li>
                    <li>
                        <Link to='/about'>About</Link>
                    </li>
                    <li>
                        <Link to='/seafood'>Seafood</Link>
                    </li>
                    <li>
                        <Link to='/food'>Food</Link>
                    </li>
                </ul>
                <hr />

                {/* Phần tử <Switch> sẽ chứa danh sách các phần tử ở <Route>
                và sẽ render ra phần tử nào khớp với current URL. Nê sử dụng phần tử
                <Switch> mỗi khi ta muốn tạo ra nhiều routes, nhưng chỉ sử dụng một route tại
                một thời điểm */}

                <Switch>
                    <Route exact path='/'>
                        <Home></Home>
                    </Route>
                    <Route exact path='/about'>
                        <About></About>
                    </Route>
                    <Route exact path='/seafood'>
                        <Seafood></Seafood>
                    </Route>
                    <Route exact path='/food'>
                        <Food></Food>
                    </Route>
                </Switch>
            </div>
        </Router>
    );
}
// Mỗi component đóng  vai trò như một page trong app
function Home(){
    return(
        <div>
            <h2>Home</h2>
        </div>
    );
}
function About(){
    return(
        <div>
            <h2>About</h2>
        </div>
    );
}
function Seafood(){
    return(
        <div>
            <h2>Cua hoàng đế nướng nguyên con - Cá chắm - Tôm hùm - Tảo biển cuốn cơm</h2>
        </div>
    )
}
function Food(){
    return(
        <div>
            <h2>Thịt gà đi bộ - Cơm tấm Sài Gòn - Bún chả Hà Nội</h2>
        </div>
    )
}