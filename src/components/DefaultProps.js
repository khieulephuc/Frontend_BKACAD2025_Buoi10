import React from "react";

class ListSeaFood extends React.Component{
    render(){
        return(
            <div>
                {/* duyệt mảng sử dụng hàm map() */}
                <h1>{this.props.name.map(
                    function nameIterator(item, i){
                        return(
                            "Nhân viên: " + (i+1) + ": " + item +
                            ((i != 2)? ', ' : '\n')
                        )
                    }
                )}</h1>
            </div>
       );
    }
}
// Truyền một array là props
ListSeaFood.defaultProps = {name: ['Công Vinh', 'Văn Quyết', 'Văn Toàn', 'Hai Long',
    'Hùng Dũng', 'Đình Triệu']}

export default ListSeaFood;