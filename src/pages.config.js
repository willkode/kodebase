import Home from './pages/Home';
import Tools from './pages/Tools';
import PromptEngine from './pages/PromptEngine';
import PromptAnalyzer from './pages/PromptAnalyzer';
import MVPMapper from './pages/MVPMapper';
import UIGenerator from './pages/UIGenerator';
import APILibrary from './pages/APILibrary';
import PromptLabs from './pages/PromptLabs';
import Spaces from './pages/Spaces';
import Tasks from './pages/Tasks';
import Resources from './pages/Resources';
import About from './pages/About';
import Videos from './pages/Videos';
import Community from './pages/Community';
import HireMe from './pages/HireMe';
import BlogPost from './pages/BlogPost';
import __Layout from './Layout.jsx';


export const PAGES = {
    "Home": Home,
    "Tools": Tools,
    "PromptEngine": PromptEngine,
    "PromptAnalyzer": PromptAnalyzer,
    "MVPMapper": MVPMapper,
    "UIGenerator": UIGenerator,
    "APILibrary": APILibrary,
    "PromptLabs": PromptLabs,
    "Spaces": Spaces,
    "Tasks": Tasks,
    "Resources": Resources,
    "About": About,
    "Videos": Videos,
    "Community": Community,
    "HireMe": HireMe,
    "BlogPost": BlogPost,
}

export const pagesConfig = {
    mainPage: "Home",
    Pages: PAGES,
    Layout: __Layout,
};