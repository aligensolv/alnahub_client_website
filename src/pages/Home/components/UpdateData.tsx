import { useEffect, useState } from 'react';
import { Input, Button, notification, Typography, Modal } from 'antd';
import { useAppDispatch, useAppSelector } from '../../../hooks/hooks';
import { loginClient, logoutClient } from '../../../redux/features/client_reducer';

import './UpdateData.css';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const { Title } = Typography;

const UpdateData = () => {
    const [inputValue, setInputValue] = useState('');
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const [t] = useTranslation();

    const handleInputChange = (e) => {
        setInputValue(e.target.value);
    };

    const handleUpdateClick = async () => {
        if (!inputValue || inputValue.trim() === '') {
            notification.error({
                message: t('invalid_input'),
                description: t('enter_valid_phone'),
            });
            return;
        }

        try {
            await dispatch(loginClient(inputValue));
            showModal();

            // Logout after 10 minutes
            setTimeout(() => {
                dispatch(logoutClient());
                navigate('/');
            }, 3 * 60 * 1000);
        } catch (error) {
            notification.error({
                message: t('error'),
                description: error.message,
            });
        }
    };

    const client = useAppSelector(state => state.client_reducer.client);
    useEffect(() => {
        if (client) {
            setInputValue(client.phone_number);
        }
    }, [client]);

    const showModal = () => {
        Modal.info({
            title: t('login_successful'),
            content: (
                <div>
                    <p>{t('you_have_logged')}</p>
                    <p>{t('session_expire_time')}</p>
                </div>
            ),
            onOk() {},
            okText: 'OK',
            centered: true,
        });
    };

    return (
        <div className="update-data-container">
            <div className="card" style={{ background: 'rgba(255, 255, 255, 0.7)', }}>
                <Title level={5}>{t('enter_your_phone')}</Title>
                <div className="input-container">
                    <Input
                        placeholder={t('enter_phone')}
                        value={inputValue}
                        onChange={handleInputChange}
                        className="phone-input"
                        inputMode='numeric'
                        pattern="[0-9]*"
                    />
                    <Button type="primary" onClick={handleUpdateClick} className="update-button">
                        {t('update')}
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default UpdateData;
