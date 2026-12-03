<script>
    import { Router, Route, Link } from "svelte-routing";
    import Login from "./pages/Login/Login.svelte";
    import { Toaster } from "svelte-hot-french-toast";
    import { user } from "./stores/userStores.js";
    import { onMount } from "svelte";
    import { fetchGet } from "./util/fetch.js";
    import { logout } from "./util/auth.js";
    import Profile from "./pages/Profile/Profile.svelte";
    import PrivateRoute from "./components/PrivateRoute.svelte";
    import Register from "./pages/Register/Register.svelte";

    onMount(async () => {
        const result = (await fetchGet("/api/auth/me"));
        if (result.data) {
            user.set(result.data);
        } else {
            user.set(null);
        };
    });

    const url = ""
</script>
<Toaster />

<h1>Scrim Manager</h1>
<Router {url}>

    <nav>
        <Link to="/">Home</Link>
        {#if $user}
            <Link to="/profile">Profile</Link>
            <p>Welcome {$user.username}</p>
            <button onclick={logout}>Log out</button>
        {:else}
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
        {/if}
    </nav>
    <div>
        <Route path="/"></Route>
        <Route path="/profile">
            <PrivateRoute>
                <Profile />
            </PrivateRoute>
        </Route>
        <Route path="/login"><Login /></Route>
        <Route path="/register"><Register /></Route>
    </div>
</Router>


