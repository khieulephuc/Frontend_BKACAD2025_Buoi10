import * as React from 'react';

const MyProps = () =>{
    // Khai báo 2 state
    const [greeting, setGretting] = React.useState('Welcome to Hanoi');
    const [isShow, setShow] = React.useState(true);

    const handleToggle = () =>{
        setShow(isShow);
    };
    // hàm xử lý khi có event xảy ra
    // event.target.value là giá trị của input element phát sinh event
    const handleChange = (event) => {
        setGretting(event.target.value);
    };
    return(
        <div>
        <button onClick={handleToggle} type="button">Ẩn hiện</button>
        <input type="text" value={greeting} onChange={handleChange}/>

        {isShow ? <Welcome text={greeting}/> : null}
        </div>
    );
};

// Component Welcome có khai báo và hiển thị props
const Welcome = ({text}) =>{
    return <h1>{text}</h1>;
};
export default MyProps;