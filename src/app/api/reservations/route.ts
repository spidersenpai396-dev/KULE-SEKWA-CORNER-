import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { generateReferenceCode } from '@/lib/auth'
import { getServerSession } from 'next-auth'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession()
    
    // If no session, return empty array (public endpoint for demo)
    if (!session?.user?.email) {
      return NextResponse.json([])
    }

    const reservations = await prisma.reservation.findMany({
      where: {
        user: {
          email: session.user.email
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    return NextResponse.json(reservations)
  } catch (error) {
    console.error('Error fetching reservations:', error)
    return NextResponse.json(
      { error: 'Failed to fetch reservations' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { 
      type, 
      date, 
      timeSlot, 
      guests, 
      rooms, 
      name, 
      phone, 
      email, 
      specialRequests, 
      dietaryNotes 
    } = body

    // Validate required fields
    if (!type || !date || !timeSlot || !guests || !name || !phone || !email) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // For demo purposes, create or find a user without authentication
    let user = await prisma.user.findUnique({
      where: { email }
    })

    if (!user) {
      // Create a temporary user for demo
      user = await prisma.user.create({
        data: {
          email,
          name,
          phone,
          role: 'CUSTOMER'
        }
      })
    }

    // Generate unique reference code
    const referenceCode = generateReferenceCode()

    const reservation = await prisma.reservation.create({
      data: {
        type,
        userId: user.id,
        date: new Date(date),
        timeSlot,
        guests,
        rooms: rooms || null,
        referenceCode,
        specialRequests: specialRequests || null,
        dietaryNotes: dietaryNotes || null,
        status: 'CONFIRMED'
      }
    })

    // TODO: Send confirmation email via Nodemailer
    // await sendConfirmationEmail(user.email, reservation)

    return NextResponse.json(reservation, { status: 201 })
  } catch (error) {
    console.error('Error creating reservation:', error)
    return NextResponse.json(
      { error: 'Failed to create reservation' },
      { status: 500 }
    )
  }
}