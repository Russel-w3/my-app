import {Outlet} from "react-router";
import {Layout, Menu, theme, Typography} from 'antd';
import {useState} from "react";
import {useNavigate, useLocation} from 'react-router';

const { Header, Footer, Content } = Layout;

export function DefaultLayout() {
    const navigate = useNavigate();
    const location = useLocation();
    const { token } = theme.useToken();
    const { colorBgElevated, colorBgLayout, colorText, colorSplit } = token;

    const routeMap = { home: '/', done: '/done', about: '/about' };
    const currentKey = Object.entries(routeMap).find(([, p]) => p === location.pathname)?.[0] || 'home';
    const [current, setCurrent] = useState(currentKey);

    const onClick = (e) => {
        setCurrent(e.key);
        navigate(routeMap[e.key]);
    };

    const items = [
        { key: 'home', label: 'Home' },
        { key: 'done', label: 'Done' },
        { key: 'about', label: 'About us' }
    ];

    return <Layout style={{minHeight: '100vh'}}>
        <Header style={{display: 'flex', alignItems: 'center', padding: '0 24px', background: colorBgElevated, borderBottom: `1px solid ${colorSplit}`}}>
            <Typography.Title level={4} style={{margin: 0, color: colorText}}>Todo App</Typography.Title>
            <Menu onClick={onClick} selectedKeys={[current]} mode="horizontal" items={items} style={{marginLeft: 32, flex: 1, background: 'transparent'}} />
        </Header>
        <Content style={{padding: '24px 32px', background: colorBgLayout}}>
            <div style={{maxWidth: 1200, margin: '0 auto'}}>
                <Outlet/>
            </div>
        </Content>
        <Footer style={{textAlign: 'center', background: colorBgElevated, borderTop: `1px solid ${colorSplit}`}}>
            © {} Russel
        </Footer>
    </Layout>
}