using System;
using Microsoft.Data.SqlClient;

namespace LabAdoNet
{
    class Program
    {
        static void Main(string[] args)
        {
            string connectionString =
                "Server=45.9.42.108,1433;Database=LabDB_04;" +
                "User Id=user4;Password=Password1234;" +
                "TrustServerCertificate=True;";

            string sqlQuery = @"SELECT m.first_name, m.last_name, d.name AS DepartmentName
                FROM dotnet.managers m
                JOIN dotnet.departments d ON m.department_id = d.id";

            try
            {
                using (SqlConnection connection = new SqlConnection(connectionString))
                {
                    connection.Open();
                    Console.WriteLine("Подключение к базе данных успешно!\n");
                    Console.WriteLine("--- Отчет: Менеджеры и их отделы ---");

                    using (SqlCommand command = new SqlCommand(sqlQuery, connection))
                    using (SqlDataReader reader = command.ExecuteReader())
                    {
                        while (reader.Read())
                        {
                            string firstName = reader["first_name"].ToString();
                            string lastName = reader["last_name"].ToString();
                            string deptName = reader["DepartmentName"].ToString();

                            Console.WriteLine(
                                $"Сотрудник: {firstName} {lastName} | Отдел: {deptName}");
                        }
                    }
                }
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Ошибка: {ex.Message}");
            }

            Console.WriteLine("\nНажмите любую клавишу для выхода...");
            Console.ReadKey();
        }
    }
}