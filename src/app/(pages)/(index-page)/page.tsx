import styles from "./Home.module.scss";

import {Typography} from "@mui/material";

const Home = async () => {
    return (
        <div className={styles.Main}>
            <Typography variant={"h1"} textAlign={"center"}>
                Hello, world!
            </Typography>
        </div>
    );
}

export default Home;
