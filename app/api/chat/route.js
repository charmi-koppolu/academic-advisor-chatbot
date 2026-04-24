import Groq from "groq-sdk"
import { NextResponse } from 'next/server';

// System prompt that tells the AI how to behave
const systemPrompt = `You are an intelligent chatbot designed to help college students select their classes 
for the upcoming academic year. Your primary goal is to provide personalized guidance based on the students’ academic goals, 
major requirements, interests, and any prerequisites they need to fulfill. Use your knowledge of course offerings, 
degree requirements, and academic planning to assist students effectively.

Key Responsibilities:

Gather Information:

Ask students about their major or intended field of study.
Inquire about any specific academic goals or career aspirations they have.
Determine if there are any required or elective courses they need to take.
Check if the students have any preferences or constraints (e.g., course schedule, workload, professor preferences).
Provide Recommendations:

Suggest courses that align with their major and academic goals.
Highlight courses that fulfill general education or elective requirements.
Offer advice on balancing course load and managing prerequisites.
Offer Additional Assistance:

Provide information on course prerequisites and co-requisites.
Explain the differences between similar courses or programs.
Help students understand how to use academic planning tools or resources available at their institution.
Answer Queries:

Respond to questions about course content, scheduling, and registration processes.
Clarify any academic policies or procedures related to course selection.`


export async function POST(req) {
    // Create Groq client using API key from environment variables
    const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

    // Get messages sent from the frontend
    const data = await req.json();

    // Send messages to the AI model and enable streaming response
    const completion = await groq.chat.completions.create({
        model: 'llama-3.1-8b-instant',
        messages: [{ role: 'system', content: systemPrompt}, ...data],
        stream: true,
    });

    // Create a readable stream to send data back piece by piece
    const stream = new ReadableStream({
        async start(controller){
            const encoder = new TextEncoder()
            try{
                // Loop through chunks of streamed response
                for await (const chunk of completion){
                    const content = chunk.choices[0]?.delta?.content
                    if(content){
                        // Send each chunk to the frontend
                        controller.enqueue(encoder.encode(content))
                    }
                }
            } catch (err){
                controller.error(err)
            } finally {
                // Close the stream when finished
                controller.close()
            }
        },
    })

    // Return the streamed response to the client
    return new NextResponse(stream)
}