"use client";

import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// Importing all the images (CARDS)
import Card1Q1 from "@/assets/Question-Card-PNG/1a.png";
import Card2Q1 from "@/assets/Question-Card-PNG/1b.png";
import Card3Q1 from "@/assets/Question-Card-PNG/1c.png";
import Card1Q2 from "@/assets/Question-Card-PNG/2a.png";
import Card2Q2 from "@/assets/Question-Card-PNG/2b.png";
import Card3Q2 from "@/assets/Question-Card-PNG/2c.png";
import Card1Q3 from "@/assets/Question-Card-PNG/3a.png";
import Card2Q3 from "@/assets/Question-Card-PNG/3b.png";
import Card3Q3 from "@/assets/Question-Card-PNG/3c.png";
import Card1Q4 from "@/assets/Question-Card-PNG/4a.png";
import Card2Q4 from "@/assets/Question-Card-PNG/4b.png";
import Card3Q4 from "@/assets/Question-Card-PNG/4c.png";
import Card1Q5 from "@/assets/Question-Card-PNG/5a.png";
import Card2Q5 from "@/assets/Question-Card-PNG/5b.png";
import Card3Q5 from "@/assets/Question-Card-PNG/5c.png";
import Card1Q6 from "@/assets/Question-Card-PNG/6a.png";
import Card2Q6 from "@/assets/Question-Card-PNG/6b.png";
import Card3Q6 from "@/assets/Question-Card-PNG/6c.png";
import Card1Q7 from "@/assets/Question-Card-PNG/7a.png";
import Card2Q7 from "@/assets/Question-Card-PNG/7b.png";
import Card3Q7 from "@/assets/Question-Card-PNG/7c.png";
import Card1Q8 from "@/assets/Question-Card-PNG/8a.png";
import Card2Q8 from "@/assets/Question-Card-PNG/8b.png";
import Card3Q8 from "@/assets/Question-Card-PNG/8c.png";

interface AnswersArr {
    txt: string; 
    select?: boolean;
    image?: string;
}

interface Question {
    id: string;         // Unique identifier: 'fullname', 'email', 'answer1', etc.
    num?: number;       // Question number (only for actual questions)
    question: string;   // The question text
    answers?: AnswersArr[];
    placeholder?: string;
    value?: string;
    type?: string;      // 'input' or 'selection'
}

interface MainQuestions {
    questions: Question[];
    currentIndex: number;
    allAnswered: boolean;
}

const initialState: MainQuestions = {
    questions: [
        {
            id: "fullname",
            type: "input",
            question: "What's Your Child's Name?",
            placeholder: "Type your name here",
            value: ""
        },
        {
            id: "email",
            type: "input",
            question: "What's Your Email?",
            placeholder: "Type your email here",
            value: ""
        },
        {
            id: "answer1",
            num: 1,
            type: "selection",
            question: "If you could create something magical, what would it be?", 
            answers: [
                { txt: "A game where I control my own world 🎮", select: false, image: Card1Q1.src }, 
                { txt: "A cool animated story ✨", select: false, image: Card2Q1.src }, 
                { txt: "A robot that helps with homework 🤖", select: false, image: Card3Q1.src }, 
            ]
        },
        {
            id: "answer2",
            num: 2,
            type: "selection",
            question: "What do you love most about computers?", 
            answers: [ 
                { txt: "Writing code and making things work 🔢", select: false, image: Card1Q2.src }, 
                { txt: "Making things look cool 🎨", select: false, image: Card2Q2.src }, 
                { txt: "Teaching computers to think like humans 🧠", select: false, image: Card3Q2.src } 
            ]
        },
        {
            id: "answer3",
            num: 3,
            type: "selection",
            question: "When playing with toys, what excites you the most?", 
            answers: [ 
                { txt: "Building something new with Lego 🏗️", select: false, image: Card1Q3.src }, 
                { txt: "Drawing and designing cool toy characters ✏️ ", select: false, image: Card2Q3.src }, 
                { txt: "Making a talking toy that understands me 🗣️", select: false, image: Card3Q3.src } 
            ]
        },
        {
            id: "answer4",
            num: 4,
            type: "selection",
            question: "What would you like to invent?", 
            answers: [ 
                { txt: "A smart app that helps people 📱", select: false, image: Card1Q4.src }, 
                { txt: "A comic book full of amazing characters 📖", select: false, image: Card2Q4.src }, 
                { txt: "A chatbot that answers all my questions 💬", select: false, image: Card3Q4.src } 
            ]
        },
        {
            id: "answer5",
            num: 5,
            type: "selection",
            question: "If you had a superpower, what would it be?", 
            answers: [ 
                { txt: "Controlling computers with my mind 🖥️", select: false, image: Card1Q5.src }, 
                { txt: "Drawing anything and making it real 🖌️", select: false, image: Card2Q5.src }, 
                { txt: "Creating robots that do amazing things 🤖", select: false, image: Card3Q5.src } 
            ]
        },
        {
            id: "answer6",
            num: 6,
            type: "selection",
            question: "How do you like to solve puzzles?", 
            answers: [ 
                { txt: "By finding the correct sequence of steps 📋", select: false, image: Card1Q6.src }, 
                { txt: "By looking at the big picture and designing a solution 🖼️", select: false, image: Card2Q6.src }, 
                { txt: "By making the puzzle solve itself with smart tricks 🎭", select: false, image: Card3Q6.src } 
            ]
        },
        {
            id: "answer7",
            num: 7,
            type: "selection",
            question: "What is your favorite type of school project?", 
            answers: [ 
                { txt: "Writing programs and debugging errors 💻", select: false, image: Card1Q7.src }, 
                { txt: "Drawing and designing posters 🎨", select: false, image: Card2Q7.src }, 
                { txt: "Researching and making smart predictions 📊", select: false, image: Card3Q7.src } 
            ]
        },
        {
            id: "answer8",
            num: 8,
            type: "selection",
            question: "How do you feel about numbers?", 
            answers: [ 
                { txt: "I love solving math problems! 🧮", select: false, image: Card1Q8.src }, 
                { txt: "I prefer playing with colors and shapes 🎨", select: false, image: Card2Q8.src }, 
                { txt: "I like using data to find hidden patterns 📊", select: false, image: Card3Q8.src } 
            ]
        }
    ],
    currentIndex: 0,
    allAnswered: false
};

const questionSlice = createSlice({
    name: "questions",
    initialState,
    reducers: {
        nextQuestion: (state) => {
            if (state.currentIndex < state.questions.length - 1) {
                state.currentIndex += 1;
            }
        },
        prevQuestion: (state) => {
            if (state.currentIndex > 0) {
                state.currentIndex -= 1;
            }
        },
        selectAnswer: (state, action: PayloadAction<string>) => {
            const currentQuestion = state.questions[state.currentIndex];

            if (currentQuestion.answers) {
                currentQuestion.answers = currentQuestion.answers.map(answer => ({
                    ...answer,
                    select: answer.txt === action.payload,
                }));
            }
        },
        updateInputValue: (state, action: PayloadAction<string>) => {
            const currentQuestion = state.questions[state.currentIndex];
            
            if (currentQuestion.type === "input") {
                currentQuestion.value = action.payload;
            }
        },
        checkAllAnswered: (state) => {
            // Check if all input questions have values
            const allInputsAnswered = state.questions
                .filter(q => q.type === "input")
                .every(q => q.value && q.value.trim() !== "");
                
            // Check if all selection questions have a selected answer
            const allSelectionsAnswered = state.questions
                .filter(q => q.type === "selection")
                .every(q => q.answers?.some(a => a.select));
                
            state.allAnswered = allInputsAnswered && allSelectionsAnswered;
        },
        resetQuestions: (state) => {
            state.questions.forEach((question) => {
                if (question.type === "input") {
                    question.value = "";
                }
                if (question.answers) {
                    question.answers.forEach((answer) => {
                        answer.select = false;
                    });
                }
            });
            state.currentIndex = 0;
            state.allAnswered = false;
        }
        
    }
});

export const { 
    nextQuestion, prevQuestion, selectAnswer, updateInputValue, checkAllAnswered, resetQuestions 
} = questionSlice.actions;
export default questionSlice.reducer;