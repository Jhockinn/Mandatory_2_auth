<script>
    let { title, children } = $props();
</script>

<div class="auth-box">
    <h2>{title}</h2>
    {@render children()}
</div>

<style>
    .auth-box {
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
        width: 320px;
        margin: 2rem auto;
        padding: 2rem;
        border-radius: 12px;
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
    }
</style>