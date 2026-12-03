app.use("/api/auth",authRoutes);
app.use("/api/ai",aiLimiter,aiRoutes);
const PORT=process.env.PORT||5000;
app.listen(PORT,()=>{
    
})