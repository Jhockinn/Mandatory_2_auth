<script>
    import { fetchPost } from "../../util/fetch.js";
    import { user } from "../../stores/userStores.js";
    import toast from "svelte-hot-french-toast";
    import { navigate, Link } from "svelte-routing";
    import AuthBox from "../../components/AuthBox.svelte";

    let username = $state('');
    let password = $state('');


    async function login() {

        if (!username || !password) {
            return toast.error("Please fill out both fields");
        }

        const loginResult = await fetchPost('/api/auth/login', { username, password });

        if (loginResult.error) {
            return toast.error(loginResult.error);
        }

        user.set(loginResult.data);

        toast.success(`Welcome back ${loginResult.data.username}`);

        navigate("/");
    }

</script>



<AuthBox title="Login">
    <input placeholder="Username" bind:value={username}>
    <input type="password" placeholder="Password" bind:value={password}>
    <button onclick={login}>Log in</button>
</AuthBox>

<p>Don't have an account? <Link to="/register">Register</Link></p>
