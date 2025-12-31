import { Result, Button } from 'antd';
import { Link, useNavigate } from 'react-router-dom';
import { primaryColor } from '../configs/colors';

const NotFound = () => {
    const navigate = useNavigate()

    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
            <Result
                status="404"
                title="404"
                subTitle="Sorry, the page you visited does not exist."
                extra={
                    <Button type="primary" onClick={() => navigate('/', { replace: true })} style={{ background: primaryColor, width: '200px' }}>
                        <Link to="/">Back Home</Link>
                    </Button>
                }
            />
        </div>
    );
};

export default NotFound;
