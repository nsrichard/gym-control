import { AppDataSource } from "./data-source";

export const testConnection = async () => {
  try {
    await AppDataSource.initialize();
    console.log("✅ Conexión exitosa a SQL Server");
    await AppDataSource.destroy();
  } catch (error) {
    console.error("❌ Error de conexión:", error);
  }
};
