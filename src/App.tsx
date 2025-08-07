import './App.css'
import TableauEmbeddedView from "./tableau/tableau-embedded-view.tsx";
//import QuickSiteEmbeddedView from "./quicksite/quicksight-embedded-view.tsx";
import QuicksightViewContainer  from "./quicksite/quicksight-view-container.tsx";
import SupersetEmbeddedView from "./superset/superset-embedded-view.tsx";
import React from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import { SiTableau, SiLooker, SiApachesuperset,SiMetabase, SiAmazonwebservices } from 'react-icons/si';



// Additional components
const LookerEmbeddedView = () => <div>Looker Integration</div>;
//const SupersetEmbeddedView = () => <div>Superset Integration</div>;
const MetabaseEmbeddedView = () => <div>Metabase Integration</div>;

function App() {
    return (
        <Router>
            <div
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    height: '100vh',
                    padding: '20px',
                    boxSizing: 'border-box'
            }}
            >
                <header className="header">
                    <h2>Embedded Analytics</h2>
                </header>
                <div style={{ paddingTop: '20px', marginTop: '20px' }}>
                <Routes >
                    <Route path="/" element={<HomePage  />} />
                    <Route path="/tableau" element={<TableauEmbeddedView />} />
                    <Route path="/looker" element={<LookerEmbeddedView />} />
                    <Route path="/superset" element={<SupersetEmbeddedView />} />
                    <Route path="/metabase" element={<MetabaseEmbeddedView />} />
                    <Route path="/quicksight" element={<QuicksightViewContainer />} />

                    {/*<Route path="/quicksight" element={<QuickSiteEmbeddedView />} />*/}

                </Routes>
                </div>
            </div>
        </Router>
    );
}

const routes: any[] =[
    {name:'tableau', icon:<SiTableau size={30} /> },
    {name:'looker', icon:<SiLooker size={30} /> },
    {name:'superset', icon:<SiApachesuperset size={30} /> },
    {name:'metabase', icon:<SiMetabase size={30} /> },
    {name:'quicksight', icon:<SiAmazonwebservices size={30} /> },

]

const HomePage = () => {
    return (
        <div className="homepage-container">
            {routes.map(({name, icon}) => (
                <Link key={name} to={`/${name}`} className="rectangle-link">
                    <div className="rectangle">
                        {icon}
                    </div>
                    <span className="rectangle-text">{name.charAt(0).toUpperCase() + name.slice(1)}</span>
                </Link>
            ))}
        </div>);

};


export default App
