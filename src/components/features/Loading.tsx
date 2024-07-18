import React, {CSSProperties} from "react";
import RotateLeftOutlinedIcon from '@mui/icons-material/RotateLeftOutlined';
import Logo from '../../assets/svg/logo'

type Props = {
    containerClass?: string
    className?: string;
    style?: CSSProperties;
    text?: string
};

const Loading: React.FC<Props> = ()=>{
    return <div className="loading">
        <div className="loadingFavicon">
            <Logo />
        </div>
        <RotateLeftOutlinedIcon className="rotateIcon"/>
        <p className="loadP">Diginnovain</p>
    </div>
}

export default Loading


