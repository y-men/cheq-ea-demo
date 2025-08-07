import {LeftNav, NavContentWrapper } from "../components/left-nav.tsx";
import QuicksightEmbeddedView  from "./quicksight-embedded-view.tsx";

export default () => {

    const navActions = [
        {
            id: 'sample0',
            label: 'Sample data',
            onClick: () => console.log('Dashboard clicked')
        },
        {
            id: 'other',
            label: 'Other',
            onClick: () => console.log('Other content loaded')
        }
        ];

    // @ts-ignore
    return (
        <LeftNav actions={navActions}>

            <NavContentWrapper navId="sample0">
                {/*<QuicksightEmbeddedView  dashboardId={`oxoxoxoxoxo`}/>*/}
                <div><> Other content11</></div>
            </NavContentWrapper>
            <NavContentWrapper navId="other">
            <div> <> Other content</></div>
            </NavContentWrapper>
        </LeftNav>
    );



}