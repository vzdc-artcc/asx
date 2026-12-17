import React from 'react';
import {AppBar, Box, Button, Toolbar, Typography} from "@mui/material";
import LoginButton from "@/components/Navbar/LoginButton";
import {Session} from "next-auth";
import Link from "next/link";
import config from '@/package.json' with {type: 'json'};
import ColorModeSwitcher from "@/components/Navbar/ColorModeSwitcher";
import Logo from "@/components/Navbar/Logo";
import AppPickerMenu from "@/components/AppPicker/AppPickerMenu";
import {isStaff} from "@/lib/staff";

export default async function Navbar({session}: { session: Session | null, }) {

    const showAdmin = await isStaff(session);

    return (
        <AppBar position="sticky">
            <Toolbar>
                <Box sx={{display: {xs: 'none', sm: 'flex',},}}>
                    <Logo/>
                </Box>
                <Link href="/" style={{textDecoration: 'none', color: 'inherit',}}>
                    <Typography variant="h6" sx={{ml: 2,}}>A.S.X. v{config.version}</Typography>
                </Link>
                <span style={{flexGrow: 1,}}></span>
                <ColorModeSwitcher/>
                <AppPickerMenu/>
                {showAdmin && <Link href="/admin" style={{color: 'inherit',}}>
                    <Button variant="outlined" color="inherit" sx={{ml: 1,}}>ADMIN</Button>
                </Link>}
                <LoginButton session={session}/>
            </Toolbar>
        </AppBar>
    );
}