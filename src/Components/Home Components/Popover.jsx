import { Popover, Space } from 'antd';

const ComponentPopover = ({ cont, oppen, onOpen, title }) => {
    return (
        <Space wrap className="ul-name-of-product">
            <Popover
                content={cont}
                trigger="hover"
                open={oppen}
                onOpenChange={onOpen}
                overlayStyle={{
                    minWidth: '250px',
                    textAlign: 'center'
                }}
            >
                <p className='popover'>{title}</p>
            </Popover>
        </Space>
    );
}

export default ComponentPopover;
