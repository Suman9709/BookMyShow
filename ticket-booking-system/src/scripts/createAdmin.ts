import dotenv from 'dotenv/config'
import bcrypt from 'bcryptjs'
import { PrismaClient } from '../../generated/prisma/client.ts'
import { PrismaPg } from '@prisma/adapter-pg'




const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL!,
})

const prisma = new PrismaClient({
    adapter,
})

async function createAdmin() {
    const hashPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD!, 10)
    const admin = await prisma.user.create({
        data: {
            name: process.env.ADMIN_NAME!,
            email: process.env.ADMIN_EMAIL!,
            password: hashPassword,
            role: 'ADMIN'
        },
        select: {
            id: true,
            name: true,
            email: true,
            role: true
        }
    })
    console.log('Admin created successfully:', admin)

}


createAdmin()
    .catch(console.error)
    .finally(async () => {
        await prisma.$disconnect()
    })


