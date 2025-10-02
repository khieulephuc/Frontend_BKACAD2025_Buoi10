function Header(){
    return (
        <div>
            <table border="1" bgcolor="solaryellow" cellSpacing="5" cellPadding="5">
                <caption>Danh sách nhân viên</caption>
                    <tr>
                        <th>Mã nhân viên</th>
                        <th>Họ tên</th>
                        <th>Địa chỉ</th>
                    </tr>
                    <tr>
                        <td rowSpan="2">1</td>
                        <td>Thảo Linh</td>
                        <td>Hà Nam</td>
                    </tr>
                    <tr>
                        <td>2</td>
                        <td>Đinh Thị Linh</td>
                        <td>Hà Nam</td>
                    </tr>
                    <tr>
                        <td>3</td>
                        <td>Anh Phúc</td>
                        <td>Hà Nội</td>
                    </tr>
                    <tr>
                        <td>4</td>
                        <td>Khiếu Lê Phúc</td>
                        <td>Hà Nội</td>
                    </tr>
            </table>
        </div>
    );
}

export default Header;