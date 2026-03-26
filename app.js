require("dotenv").config();
const express = require("express");
const connectToDb = require("./src/config/connect_to_db");
const app = express();
const authRoutes = require("./src/routes/auth_routes");
const productRoutes = require("./src/routes/product_routes");
const ExpressError = require("./src/utils/express_error");

const port = process.env.PORT || 3000;

connectToDb();
app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use("/auth", authRoutes);
app.use("/product", productRoutes);

app.use((req, res, next) => {
  next(
    new ExpressError(
      400,
      `the resuested url ${req.originalUrl} was not found on this server`,
    ),
  );
});

// Global Express error handling middleware
app.use((err, req, res, next) => {
  const { status = 500, message = "Something went wrong",stack } = err;
  res.status(status).json({
    success: false,
    message,
    stack
  });
});

app.listen(port, () => {
  console.log(`server is listening to port ${port}`);
});
