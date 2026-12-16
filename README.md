#DevTinder

-Create vite+React
-install tailwindcss
-install daisy UI
- Components 
  -navbar.jsx

-React Router [npm install react-router-dom]
-create BrowserRouter > Routes > Route
-children Route 
-create outlet in ur body component

1.Login page
-install axios
- cors - install cors in backend => add middleware to with configuration : origin , credentials
- wherever u're making API call so pass axios =>{withcredentials,true }
-intall Redux toolkit {
  Read Docs : https://redux.js.org/toolkit/introduction/getting-started
}
-install react redux and redux toolkit 
-configureStore => provider => createslice => add reucer to store
-Add devtools redux in chrome
- you shouldn't access other routes without login, if token is not defined redirect to login page 

-Logout 

-Feed  [get feed and add feed to the store and build usercard]

-Edit profile feature built with show toast message on save profile

-New Page - see all my connections at one place 

-New Page - see all my connection Request

-feature created to accept and reject connection request 

-send/ignore the user card from feef
-signup
-end to end testing 

Body

NavBar
Route =/ => Feed
Route =/login => Login
Route =/connections => Connections
Route =/profile => Profile
