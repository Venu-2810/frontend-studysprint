import express from "express";
const app = express();

app.get("/api/health", (req,res) => {
    res.json({ ok:true });
});

export default app;

if (process.env.NODE_ENV !== "test") {
    const PORT = process.env.PORT || 4000;
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}