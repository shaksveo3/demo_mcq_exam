        // Questions data - Premiere Pro & Animation Questions

const originalQuestions = [
            {
                id: 1,
                text: "Effect Controls প্যানেলে কোনো প্রপার্টি (যেমন Scale বা Position) অ্যানিমেট করা শুরু করতে, প্রথমে কোন আইকনটিতে ক্লিক করতে হয়?",
                options: [
                    { id: "A", text: "The reset arrow (রিসেট অ্যারো)" },
                    { id: "B", text: "The 'fx' icon ('fx' আইকন)" },
                    { id: "C", text: "The stopwatch icon (স্টপওয়াচ আইকন)" },
                    { id: "D", text: "The diamond icon (ডায়মন্ড আইকন)" }
                ],
                correctAnswer: "C",
                source: "Premiere Pro: Animation Basics"
            },
            {
                id: 2,
                text: "আপনি একটি লোগো ঘোরানোর (spin) জন্য অ্যানিমেট করছেন, কিন্তু এটি কেন্দ্রের পরিবর্তে উপরের-বাম কোণ থেকে ঘুরছে। এটি ঠিক করতে কোন প্রপার্টিটি অ্যাডজাস্ট করতে হবে?",
                options: [
                    { id: "A", text: "Opacity" },
                    { id: "B", text: "Anchor Point" },
                    { id: "C", text: "Anti-flicker Filter" },
                    { id: "D", text: "Position" }
                ],
                correctAnswer: "B",
                source: "Premiere Pro: Motion Graphics"
            },
            {
                id: 3,
                text: "কোনো বস্তুকে থেমে থাকা অবস্থা থেকে স্মুথভাবে গতি বাড়ানো (accelerate) এবং আবার স্মুথভাবে থামানোর জন্য আপনি কোন ইন্টারপোলেশন (interpolation) মেথড ব্যবহার করবেন?",
                options: [
                    { id: "A", text: "Hold" },
                    { id: "B", text: "Bezier (Ease In/Out)" },
                    { id: "C", text: "Constant" },
                    { id: "D", text: "Linear" }
                ],
                correctAnswer: "B",
                source: "Premiere Pro: Keyframe Interpolation"
            },
            {
                id: 4,
                text: "এক ক্লিপ থেকে অন্য ক্লিপে হুবহু একই মোশন অ্যানিমেশন কীভাবে অ্যাপ্লাই বা প্রয়োগ করা যায়?",
                options: [
                    { id: "A", text: "প্রথম ক্লিপটি টেনে দ্বিতীয়টির ওপর ছেড়ে দিয়ে" },
                    { id: "B", text: "'Match Frame' কমান্ড ব্যবহার করে" },
                    { id: "C", text: "ক্লিপটি কপি করে 'Paste Attributes' ব্যবহার করে" },
                    { id: "D", text: "ক্লিপগুলোকে গ্রুপ করে" }
                ],
                correctAnswer: "C",
                source: "Premiere Pro: Attributes & Effects"
            },
            {
                id: 5,
                text: "টাইমলাইনে যোগ করার আগে প্রোজেক্ট বিন (bin) থেকে র ফুটেজ প্রিভিউ দেখার জন্য কোন প্যানেলটি ব্যবহার করা হয়?",
                options: [
                    { id: "A", text: "Lumetri Scopes" },
                    { id: "B", text: "Program Monitor" },
                    { id: "C", text: "Source Monitor" },
                    { id: "D", text: "Effect Controls" }
                ],
                correctAnswer: "C",
                source: "Premiere Pro: Interface & Panels"
            },
            {
                id: 6,
                text: "টাইমলাইনে থাকা একটি ক্লিপকে কেটে দুই ভাগে ভাগ করতে আপনি কোন টুলটি ব্যবহার করবেন?",
                options: [
                    { id: "A", text: "Slip Tool" },
                    { id: "B", text: "Razor Tool" },
                    { id: "C", text: "Pen Tool" },
                    { id: "D", text: "Selection Tool" }
                ],
                correctAnswer: "B",
                source: "Premiere Pro: Editing Tools"
            },
            {
                id: 7,
                text: "Premiere Pro-তে একটি 'Sequence' তৈরি করার মূল উদ্দেশ্য কী?",
                options: [
                    { id: "A", text: "ফাইনাল ভিডিও এক্সপোর্ট করা" },
                    { id: "B", text: "ভিডিও এবং অডিও ক্লিপগুলোকে ক্রমানুসারে সাজানো এবং এডিট করা" },
                    { id: "C", text: "প্রোজেক্ট প্যানেলে ফাইলগুলো গুছিয়ে রাখা" },
                    { id: "D", text: "একটি নির্দিষ্ট ক্লিপের কালার ঠিক করা" }
                ],
                correctAnswer: "B",
                source: "Premiere Pro: Sequences"
            },
            {
                id: 8,
                text: "টাইমলাইনে দুটি ক্লিপের মাঝখানের গ্যাপ বা ফাঁকা স্থান অটোমেটিক বন্ধ করতে কোন ফিচারটি ব্যবহার করা উচিত?",
                options: [
                    { id: "A", text: "Lift" },
                    { id: "B", text: "Overwrite" },
                    { id: "C", text: "Ripple Delete" },
                    { id: "D", text: "Group" }
                ],
                correctAnswer: "C",
                source: "Premiere Pro: Timeline Editing"
            },
            {
                id: 9,
                text: "'Adjustment Layer'-এর কাজ কী?",
                options: [
                    { id: "A", text: "কাঁপা ফুটেজ অটোমেটিক স্টেবিলাইজ করা" },
                    { id: "B", text: "সব অডিও ট্র্যাকের ভলিউম ঠিক করা" },
                    { id: "C", text: "ক্লিপগুলোকে গুছিয়ে রাখার জন্য গ্রুপ করা" },
                    { id: "D", text: "টাইমলাইনে এর নিচে থাকা একাধিক ক্লিপের ওপর একসাথে ইফেক্ট প্রয়োগ করা" }
                ],
                correctAnswer: "D",
                source: "Premiere Pro: Adjustment Layers"
            },
            {
                id: 10,
                text: "Premiere Pro-তে 'Nesting' বলতে কী বোঝায়?",
                options: [
                    { id: "A", text: "একটি সিকোয়েন্সকে অন্য একটি সিকোয়েন্সের ভেতরে রাখা" },
                    { id: "B", text: "অডিও এবং ভিডিও একসাথে লিঙ্ক করা" },
                    { id: "C", text: "প্রোজেক্টের একটি ব্যাকআপ তৈরি করা" },
                    { id: "D", text: "মাল্টি-ক্যামেরা ফুটেজ সিঙ্ক করা" }
                ],
                correctAnswer: "A",
                source: "Premiere Pro: Sequences"
            },
            {
                id: 11,
                text: "কোন কি-ফ্রেম ইন্টারপোলেশন মেথড ভ্যালুর পরিবর্তনকে (ত্বরণ/মন্থরতা) মসৃণ বা কার্ভ আকারে তৈরি করে?",
                options: [
                    { id: "A", text: "Constant" },
                    { id: "B", text: "Hold" },
                    { id: "C", text: "Linear" },
                    { id: "D", text: "Bezier" }
                ],
                correctAnswer: "D",
                source: "Premiere Pro: Keyframe Interpolation"
            },
            {
                id: 12,
                text: "স্লাইডার এবং অটোমেশন ব্যবহার করে ডায়ালগ, মিউজিক এবং সাউন্ড ইফেক্ট মিক্স করার জন্য কোন প্যানেলটি সবচেয়ে উপযুক্ত?",
                options: [
                    { id: "A", text: "Essential Graphics" },
                    { id: "B", text: "Audio Track Mixer" },
                    { id: "C", text: "Effect Controls" },
                    { id: "D", text: "Audio Clip Mixer" }
                ],
                correctAnswer: "B",
                source: "Premiere Pro: Audio Mixing"
            },
            {
                id: 13,
                text: "গ্রিন স্ক্রিন ব্যাকগ্রাউন্ড রিমুভ করার জন্য Premiere Pro-তে কোন ইফেক্টটি ইন্ডাস্ট্রি স্ট্যান্ডার্ড হিসেবে ধরা হয়?",
                options: [
                    { id: "A", text: "Ultra Key" },
                    { id: "B", text: "Color Key" },
                    { id: "C", text: "Luma Key" },
                    { id: "D", text: "Track Matte Key" }
                ],
                correctAnswer: "B",
                source: "Premiere Pro: Keying Effects"
            },
            {
                id: 14,
                text: "ওয়েবের জন্য (YouTube/Vimeo) ভিডিও এক্সপোর্ট করার সময়, কোয়ালিটি এবং কম্প্যাটিবিলিটির জন্য কোন ফরম্যাটটি সবচেয়ে বেশি রিকমেন্ড করা হয়?",
                options: [
                    { id: "A", text: "GIF" },
                    { id: "B", text: "ProRes 4444" },
                    { id: "C", text: "AVI Uncompressed" },
                    { id: "D", text: "H.264 (MP4)" }
                ],
                correctAnswer: "D",
                source: "Premiere Pro: Export & Formats"
            },
            {
                id: 15,
                text: "কোনো বস্তু থামার মুহূর্তে একটি স্মুথ বা মসৃণ মন্থরতা (deceleration) তৈরি করতে শেষের কি-ফ্রেমে কোন ইন্টারপোলেশন প্রয়োগ করা উচিত?",
                options: [
                    { id: "A", text: "Linear" },
                    { id: "B", text: "Ease Out" },
                    { id: "C", text: "Spatial" },
                    { id: "D", text: "Ease In" }
                ],
                correctAnswer: "D",
                source: "Premiere Pro: Animation Timing"
            },
            {
                id: 16,
                text: "Effect Controls প্যানেলে 'Velocity' গ্রাফ আপনাকে কী পরিবর্তন করার সুযোগ দেয়?",
                options: [
                    { id: "A", text: "ক্লিপের রেজোলিউশন" },
                    { id: "B", text: "অডিও ভলিউম" },
                    { id: "C", text: "কি-ফ্রেমগুলোর মাঝখানের পরিবর্তনের গতি (Speed of change)" },
                    { id: "D", text: "ক্লিপের রঙ" }
                ],
                correctAnswer: "C",
                source: "Premiere Pro: Velocity Graph"
            },
            {
                id: 17,
                text: "আপনি যদি কোনো ক্লিপের স্পিড অ্যানিমেট করতে চান (speed ramping), তবে টাইমলাইন ক্লিপের ওপর সরাসরি কোন টুল বা ফিচারটি ব্যবহার করতে হয়?",
                options: [
                    { id: "A", text: "Rate Stretch Tool" },
                    { id: "B", text: "Posterize Time" },
                    { id: "C", text: "Time Remapping" },
                    { id: "D", text: "Speed/Duration" }
                ],
                correctAnswer: "D",
                source: "Premiere Pro: Speed Controls"
            },
            {
                id: 18,
                text: "কোন প্যানেল আপনাকে এমন টেক্সট টেমপ্লেট তৈরি করতে দেয় যা অ্যানিমেশন প্রপার্টি ধরে রাখে কিন্তু টেক্সট এডিট করার সুযোগ দেয়?",
                options: [
                    { id: "A", text: "Legacy Title" },
                    { id: "B", text: "Lumetri Color" },
                    { id: "C", text: "Essential Graphics" },
                    { id: "D", text: "Project Panel" }
                ],
                correctAnswer: "C",
                source: "Premiere Pro: Essential Graphics"
            },
            {
                id: 19,
                text: "স্কেল বা পজিশন অ্যানিমেট করার আগে একাধিক ক্লিপকে 'Nesting' করার সুবিধা কী?",
                options: [
                    { id: "A", text: "এটি রেজোলিউশন বাড়ায়" },
                    { id: "B", text: "এটি অটোমেটিক রেন্ডার করে দেয়" },
                    { id: "C", text: "এটি ক্লিপগুলোকে গ্রুপ করে ফেলে, ফলে তারা একটি সিঙ্গেল ইউনিট হিসেবে নড়াচড়া করে" },
                    { id: "D", text: "এটি অডিও প্লে হওয়া বন্ধ করে দেয়" }
                ],
                correctAnswer: "C",
                source: "Premiere Pro: Nesting"
            },
            {
                id: 20,
                text: "Effect Controls প্যানেলে কোন ভিজ্যুয়াল সংকেত দেখে বোঝা যায় যে একটি প্রপার্টি বর্তমানে অ্যানিমেট করা হচ্ছে (কি-ফ্রেম চালু আছে)?",
                options: [
                    { id: "A", text: "স্টপওয়াচ আইকনটি নীল রঙের হয়ে যায়" },
                    { id: "B", text: "ভ্যালুর নিচে আন্ডারলাইন থাকে" },
                    { id: "C", text: "লেখাটি লাল হয়ে যায়" },
                    { id: "D", text: "একটি সবুজ ডট দেখা যায়" }
                ],
                correctAnswer: "A",
                source: "Premiere Pro: Keyframe Indicators"
            },
            {
                id: 21,
                text: "ডিজনি (Disney) প্রবর্তিত অ্যানিমেশনের মৌলিক নীতিমালা বা 'Principles of Animation' কয়টি?",
                options: [
                    { id: "A", text: "১০টি" },
                    { id: "B", text: "১২টি" },
                    { id: "C", text: "৫টি" },
                    { id: "D", text: "৮টি" }
                ],
                correctAnswer: "B",
                source: "Animation Theory: Disney Principles"
            },
            {
                id: 22,
                text: "'অ্যানিমেশন' (Animation) বলতে মূলত কী বোঝায়?",
                options: [
                    { id: "A", text: "শুধুমাত্র কার্টুন চরিত্র আঁকা" },
                    { id: "B", text: "স্থির চিত্রকে দ্রুত পর্যায়ক্রমে দেখিয়ে গতির ভ্রম (Illusion of movement) তৈরি করা" },
                    { id: "C", text: "ভিডিও ফুটেজের কালার পরিবর্তন করা" },
                    { id: "D", text: "অডিও রেকর্ড করা" }
                ],
                correctAnswer: "B",
                source: "Animation Basics: Definition"
            },
            {
                id: 23,
                text: "'মোশন গ্রাফিক্স' (Motion Graphics) এবং সাধারণ কার্টুন অ্যানিমেশনের মূল পার্থক্য কী?",
                options: [
                    { id: "A", text: "মোশন গ্রাফিক্স শুধুমাত্র হাতে আঁকা হয়" },
                    { id: "B", text: "মোশন গ্রাফিক্স মূলত গ্রাফিক ডিজাইন বা টেক্সটকে অ্যানিমেট করা, যা সাধারণত গল্প বা চরিত্র-ভিত্তিক নয়" },
                    { id: "C", text: "মোশন গ্রাফিক্সের জন্য কোনো সফটওয়্যার লাগে না" },
                    { id: "D", text: "মোশন গ্রাফিক্স এবং ভিডিও এডিটিং হুবহু একই জিনিস" }
                ],
                correctAnswer: "B",
                source: "Animation: Motion Graphics vs Cartoon"
            },
            {
                id: 24,
                text: "ভিডিও বা অ্যানিমেশনে 'FPS' এর পূর্ণরূপ কী?",
                options: [
                    { id: "A", text: "Frames Per Second" },
                    { id: "B", text: "First Play Speed" },
                    { id: "C", text: "Fast Processing System" },
                    { id: "D", text: "Final Project Save" }
                ],
                correctAnswer: "A",
                source: "Video Production: Frame Rate"
            },
            {
                id: 25,
                text: "অ্যানিমেশনের ১২টি প্রিন্সিপালের মধ্যে কোনটি বস্তুর ওজন এবং নমনীয়তা (Weight and Flexibility) বোঝাতে ব্যবহৃত হয়?",
                options: [
                    { id: "A", text: "Anticipation" },
                    { id: "B", text: "Staging" },
                    { id: "C", text: "Squash and Stretch" },
                    { id: "D", text: "Timing" }
                ],
                correctAnswer: "C",
                source: "Animation Theory: 12 Principles"
            }
        ];