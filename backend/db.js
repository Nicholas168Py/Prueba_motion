import { Sequelize } from "sequelize";

let sequelize;

if (process.env.DATABASE_URL) {
    // Render → PostgreSQL
    sequelize = new Sequelize(process.env.DATABASE_URL, {
        dialect: "postgres",
        protocol: "postgres",
        dialectOptions: {
            ssl: {
                require: true,
                rejectUnauthorized: false,
            },
        },
    });
} else {
    // Local → SQLite
    sequelize = new Sequelize({
        dialect: "sqlite",
        storage: "./database.sqlite",
    });
}

export default sequelize;


