import React from 'react';
import {AirspaceViewerDataProvider} from "@/contexts/AirspaceViewerDataContext";
import {Alert, Box, Button, Card, CardContent, Container, Divider, Grid, Stack, Typography} from "@mui/material";
import {AirspaceViewerConfigProvider} from "@/contexts/AirspaceViewerConfigContext";
import AirspaceConditionSelector from "@/components/Viewer/AirspaceCondition/AirspaceConditionSelector";
import VideoMapSelector from "@/components/Viewer/VideoMapSelector/VideoMapSelector";
import FacilitySelector from "@/components/Viewer/FacilitySelector/FacilitySelector";
import Map from "@/components/Viewer/Map/Map";
import {Home, Info} from "@mui/icons-material";
import Link from "next/link";
import ConfigImportExportButton from "@/components/Viewer/ConfigImportExportButton";
import RouteAddForm from "@/components/Viewer/Route/RouteAddForm";
import RouteList from "@/components/Viewer/Route/RouteList";

const {EVENT_SPLITS_URL} = process.env;

export default async function AirspaceViewer({showEventSplits}: { showEventSplits?: boolean }) {

    let eventSplits = undefined;
    if (showEventSplits) {
        // Every visit asks the website, so a slow or failing website shows the card below instead of a page that hangs
        const res = await fetch(EVENT_SPLITS_URL || '', {
            // Next.js serves an expired response once more before it loads a new one, which would show old splits when an
            // event starts.
            cache: 'no-store',
            signal: AbortSignal.timeout(5000),
        }).catch((error) => {
            console.error('Could not load the event splits:', error);
            return null;
        });

        if (res?.ok) {
            eventSplits = await res.json();
        } else {
            return (
                <Container maxWidth="lg" sx={{mt: 2,}}>
                    <Card>
                        <CardContent>
                            <Stack direction="row" spacing={1} sx={{mb: 1, alignItems: 'center'}}>
                                <Info color="error"/>
                                <Typography variant="h5">Unable to Load Event Splits</Typography>
                            </Stack>
                            <Typography gutterBottom>We could not communicate with the vZDC website properly in order to
                                fetch the event splits.</Typography>
                            <Typography gutterBottom>If this problem persists, inform the Webmaster or the web
                                team.</Typography>
                            <Link href="/" style={{color: 'inherit', textDecoration: 'none',}}>
                                <Button variant="contained" size="large" startIcon={<Home/>}>
                                    Home
                                </Button>
                            </Link>
                        </CardContent>
                    </Card>
                </Container>
            );
        }
    }

    return (
        <AirspaceViewerDataProvider>
            <AirspaceViewerConfigProvider eventSplits={eventSplits}>
                <Grid container columns={10} spacing={2} sx={{m: 2}}>
                    {eventSplits?.length === 0 && <Grid size={10}>
                        <Alert severity="info">No event splits are active right now. They show up here when an event with
                            splits starts.</Alert>
                    </Grid>}
                    <Grid size={10}>
                        <AirspaceConditionSelector/>
                    </Grid>
                    <Grid size={{xs: 10, md: 3, xl: 2,}}
                           sx={{height: {xs: '300px', md: 'calc(100vh - 64px - 96px)',},}}>
                        <Stack direction="column" spacing={2} sx={{ height: '100%',}}>
                            <Card sx={{height: '50%', overflow: 'auto',}}>
                                <CardContent>
                                    <Box sx={{height: '100%',}}>
                                        <Typography variant="h6" sx={{ textAlign: 'center' }} gutterBottom>Map
                                            Settings <ConfigImportExportButton/></Typography>
                                        <Divider sx={{my: 2,}}/>
                                        <VideoMapSelector/>
                                        <Divider sx={{my: 2,}}/>
                                        <FacilitySelector/>
                                    </Box>
                                </CardContent>
                            </Card>
                            <Card sx={{height: '50%', overflow: 'auto',}}>
                                <CardContent>
                                    <Box sx={{height: '100%', textAlign: 'center',}}>
                                        <Typography variant="h6" sx={{ textAlign: 'center' }} gutterBottom>Route/Point Projection</Typography>
                                        <Divider sx={{my: 2,}}/>
                                        <RouteAddForm />
                                        <Divider sx={{my: 2,}}/>
                                        <RouteList />
                                    </Box>
                                </CardContent>
                            </Card>
                        </Stack>
                    </Grid>
                    <Grid size={{xs: 10, md: 7, xl: 8,}}
                           sx={{height: {xs: '100vh', md: 'calc(100vh - 64px - 96px)',},}}>
                        <Map/>
                    </Grid>
                </Grid>
            </AirspaceViewerConfigProvider>
        </AirspaceViewerDataProvider>
    );
}