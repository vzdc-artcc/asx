import React from 'react';
import {getServerSession} from "next-auth";
import {authOptions} from "@/auth/auth";
import {Container, Grid, Typography} from "@mui/material";
import AdminMenu from "@/components/Admin/AdminMenu";
import {Metadata} from "next";
import {isStaff} from "@/lib/staff";

export const metadata: Metadata = {
    title: 'Admin | vZDC ASX',
    description: 'vZDC ASX admin page',
};

export default async function Layout({children}: { children: React.ReactNode }) {

    const session = await getServerSession(authOptions);

    if (!session) {
        return <Typography>Only members of the ARTCC can access the ASX. Login to continue.</Typography>
    }

    if (!await isStaff(session)) {
        return <Typography>Only staff members of the ARTCC can access the admin section</Typography>
    }

    return (
        <Container maxWidth="xl">
            <Grid container columns={9} spacing={2} sx={{mt: 2,}}>
                <Grid size={{xs: 9, lg: 2,}}>
                    <AdminMenu/>
                </Grid>
                <Grid size="grow">
                    {children}
                </Grid>
            </Grid>
        </Container>
    );
}