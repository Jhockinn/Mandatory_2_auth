<script>
    import { fetchPost } from "../../util/fetch.js";
    import toast from "svelte-hot-french-toast";
    import { navigate, Link } from "svelte-routing";
    import AuthBox from "../../components/AuthBox.svelte";

    let email = $state('');
    let username = $state('');
    let password = $state('');


    async function register() {

        if (!email || !username || !password) {
            return toast.error("Please fill out all fields");
        }

        const registerResult = await fetchPost('/api/auth/register', {
            email,
            username,
            password
        });

        if (registerResult.error) {
            return toast.error(registerResult.error);
        }

        toast.success("Account created! Check your email");

        navigate("/login");
    }


</script>

<AuthBox title="Register">
    <input placeholder="Email" type="email" bind:value={email}>
    <input placeholder="Username" bind:value={username}>
    <input type="password" placeholder="Password" bind:value={password}>
    <button onclick={register}>Register</button>
</AuthBox>

<p>Already have an account? <Link to="/login">Login</Link></p>
    