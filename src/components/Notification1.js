import React from 'react';
import '../../node_modules/rsuite/dist/rsuite.min.css';
import {Notification, Button} from 'rsuite';
import {useToaster} from 'rsuite/toaster';

export default function Notification1(){
    const toaster = useToaster();

    return(
        <div style={{margin: '20', textAlign: 'center'}}>
            <h3 style={{color: 'green'}}>Quản lý món ăn</h3>

            <h3>React Suite Notification Drinks</h3>

            <br /><br />

            <div className="notification-name">
                <Notification type="success" header="Success">
                    <p>Sinh tố Mãng cầu - notification success</p>
                </Notification><br />
                <Notification type="warning" header="Warning">
                    <p>Sinh tố nha đam - a notification warning</p>
                </Notification><br />
                <Notification type="error" header="Error">
                    <p>Chè xoài - caramel - error notification</p>
                </Notification><br />
                <Notification type="info" header="Information">
                    <p>Cháo bào ngư - Miến cua bể - SÚp tôm hùm - info notification</p>
                </Notification><br />
                <Notification type="primary" header="Primary">
                    <p>Súp yến long nhãn - Panacotta xoài - Sầu riêng Thái - primary notification</p>
                </Notification>
            </div>

            <h3>Minh họa ẩn hiện popup với React Suite Notification toaster Methods</h3>
            <br /><br />

            <Button
                onClick={() => toaster.push(
                <Notification type={'success'}
                    header={'Danh sách Food'} closable>
                        <h4>Gà rán - Tôm chiên - Lẩu đuôi bò - Bún bò Huế</h4>
                    </Notification>,
                    {placement: 'topStart'})}>
                        Hiện thông báo!
            </Button><br /><br />
            <Button onClick={() => toaster.clear()}>Đóng thông báo</Button>
        </div>
    );
}