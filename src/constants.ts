import { Food, Recipe } from './types';

export const FOOD_DATABASE: Food[] = [
  // 川菜 (Sichuan)
  { id: 'sc1', name: 'Kung Pao Chicken', nameKey: 'kungPaoChicken', calories: 420, protein: 28, carbs: 12, fat: 28, unit: 'portion', amount: 1, gramsPerUnit: 300, image: 'https://picsum.photos/seed/kungpao/100/100', cuisine: 'Sichuan' },
  { id: 'sc2', name: 'Mapo Tofu', nameKey: 'mapoTofu', calories: 280, protein: 15, carbs: 8, fat: 20, unit: 'portion', amount: 1, gramsPerUnit: 350, image: 'https://picsum.photos/seed/mapotofu/100/100', cuisine: 'Sichuan' },
  { id: 'sc3', name: 'Twice-Cooked Pork', nameKey: 'twiceCookedPork', calories: 550, protein: 22, carbs: 6, fat: 48, unit: 'portion', amount: 1, gramsPerUnit: 250, image: 'https://picsum.photos/seed/twicepork/100/100', cuisine: 'Sichuan' },
  { id: 'sc4', name: 'Spicy Boiled Fish', nameKey: 'spicyBoiledFish', calories: 480, protein: 35, carbs: 10, fat: 32, unit: 'portion', amount: 1, gramsPerUnit: 400, image: 'https://picsum.photos/seed/boiledfish/100/100', cuisine: 'Sichuan' },
  { id: 'sc5', name: 'Dan Dan Noodles', nameKey: 'danDanNoodles', calories: 450, protein: 12, carbs: 55, fat: 20, unit: 'bowl', amount: 1, gramsPerUnit: 300, image: 'https://picsum.photos/seed/dandan/100/100', cuisine: 'Sichuan' },
  { id: 'sc6', name: 'Spicy Chicken (La Zi Ji)', nameKey: 'laZiJi', calories: 520, protein: 30, carbs: 15, fat: 38, unit: 'portion', amount: 1, gramsPerUnit: 250, image: 'https://picsum.photos/seed/laziji/100/100', cuisine: 'Sichuan' },
  { id: 'sc7', name: 'Fish-Flavored Shredded Pork', nameKey: 'fishFlavoredPork', calories: 380, protein: 20, carbs: 18, fat: 25, unit: 'portion', amount: 1, gramsPerUnit: 300, image: 'https://picsum.photos/seed/fishpork/100/100', cuisine: 'Sichuan' },
  { id: 'sc8', name: 'Cold Noodles with Sesame Sauce', nameKey: 'coldNoodlesSesame', calories: 320, protein: 8, carbs: 50, fat: 10, unit: 'bowl', amount: 1, gramsPerUnit: 250, image: 'https://picsum.photos/seed/coldnoodles/100/100', cuisine: 'Sichuan' },
  { id: 'sc9', name: 'Sichuan Hot Pot (Base)', nameKey: 'hotPotBase', calories: 800, protein: 5, carbs: 10, fat: 85, unit: 'pot', amount: 1, gramsPerUnit: 500, image: 'https://picsum.photos/seed/hotpot/100/100', cuisine: 'Sichuan' },
  { id: 'sc10', name: 'Ants Climbing a Tree', nameKey: 'antsClimbingTree', calories: 350, protein: 10, carbs: 45, fat: 15, unit: 'portion', amount: 1, gramsPerUnit: 300, image: 'https://picsum.photos/seed/ants/100/100', cuisine: 'Sichuan' },

  // 粤菜 (Cantonese)
  { id: 'gd1', name: 'Dim Sum (Siu Mai)', nameKey: 'siuMai', calories: 180, protein: 10, carbs: 15, fat: 8, unit: 'portion', amount: 1, gramsPerUnit: 120, image: 'https://picsum.photos/seed/siumai/100/100', cuisine: 'Cantonese' },
  { id: 'gd2', name: 'Shrimp Dumplings (Har Gow)', nameKey: 'harGow', calories: 150, protein: 8, carbs: 20, fat: 4, unit: 'portion', amount: 1, gramsPerUnit: 100, image: 'https://picsum.photos/seed/hargow/100/100', cuisine: 'Cantonese' },
  { id: 'gd3', name: 'Roast Duck', nameKey: 'roastDuck', calories: 450, protein: 25, carbs: 2, fat: 38, unit: 'portion', amount: 1, gramsPerUnit: 200, image: 'https://picsum.photos/seed/roastduck/100/100', cuisine: 'Cantonese' },
  { id: 'gd4', name: 'Char Siu (BBQ Pork)', nameKey: 'charSiu', calories: 400, protein: 22, carbs: 15, fat: 28, unit: 'portion', amount: 1, gramsPerUnit: 200, image: 'https://picsum.photos/seed/charsiu/100/100', cuisine: 'Cantonese' },
  { id: 'gd5', name: 'Steamed Fish (Cantonese Style)', nameKey: 'steamedFishCantonese', calories: 220, protein: 30, carbs: 2, fat: 10, unit: 'portion', amount: 1, gramsPerUnit: 300, image: 'https://picsum.photos/seed/steamedfish/100/100', cuisine: 'Cantonese' },
  { id: 'gd6', name: 'Beef Chow Fun', nameKey: 'beefChowFun', calories: 650, protein: 20, carbs: 80, fat: 28, unit: 'portion', amount: 1, gramsPerUnit: 400, image: 'https://picsum.photos/seed/chowfun/100/100', cuisine: 'Cantonese' },
  { id: 'gd7', name: 'Wonton Soup', nameKey: 'wontonSoupCantonese', calories: 240, protein: 15, carbs: 25, fat: 8, unit: 'bowl', amount: 1, gramsPerUnit: 350, image: 'https://picsum.photos/seed/wontonsoup/100/100', cuisine: 'Cantonese' },
  { id: 'gd8', name: 'White Cut Chicken', nameKey: 'whiteCutChicken', calories: 280, protein: 35, carbs: 0, fat: 15, unit: 'portion', amount: 1, gramsPerUnit: 250, image: 'https://picsum.photos/seed/whitechicken/100/100', cuisine: 'Cantonese' },
  { id: 'gd9', name: 'Claypot Rice', nameKey: 'claypotRice', calories: 700, protein: 25, carbs: 90, fat: 25, unit: 'pot', amount: 1, gramsPerUnit: 500, image: 'https://picsum.photos/seed/claypot/100/100', cuisine: 'Cantonese' },
  { id: 'gd10', name: 'Egg Tart', nameKey: 'eggTart', calories: 220, protein: 4, carbs: 22, fat: 13, unit: 'unit', amount: 1, gramsPerUnit: 60, image: 'https://picsum.photos/seed/eggtart/100/100', cuisine: 'Cantonese' },

  // 鲁菜 (Shandong)
  { id: 'sd1', name: 'Braised Sea Cucumber', nameKey: 'braisedSeaCucumber', calories: 150, protein: 20, carbs: 5, fat: 5, unit: 'portion', amount: 1, gramsPerUnit: 200, image: 'https://picsum.photos/seed/seacucumber/100/100', cuisine: 'Shandong' },
  { id: 'sd2', name: 'Sweet and Sour Carp', nameKey: 'sweetSourCarp', calories: 450, protein: 30, carbs: 40, fat: 18, unit: 'portion', amount: 1, gramsPerUnit: 400, image: 'https://picsum.photos/seed/carp/100/100', cuisine: 'Shandong' },
  { id: 'sd3', name: 'Dezhou Braised Chicken', nameKey: 'dezhouChicken', calories: 350, protein: 32, carbs: 2, fat: 24, unit: 'portion', amount: 1, gramsPerUnit: 300, image: 'https://picsum.photos/seed/dezhouchicken/100/100', cuisine: 'Shandong' },
  { id: 'sd4', name: 'Stir-fried Pig Kidney', nameKey: 'friedKidney', calories: 280, protein: 25, carbs: 5, fat: 18, unit: 'portion', amount: 1, gramsPerUnit: 250, image: 'https://picsum.photos/seed/kidney/100/100', cuisine: 'Shandong' },
  { id: 'sd5', name: 'Braised Intestines in Brown Sauce', nameKey: 'braisedIntestines', calories: 500, protein: 18, carbs: 10, fat: 42, unit: 'portion', amount: 1, gramsPerUnit: 250, image: 'https://picsum.photos/seed/intestines/100/100', cuisine: 'Shandong' },
  { id: 'sd6', name: 'Scallion Braised Sea Cucumber', nameKey: 'scallionSeaCucumber', calories: 180, protein: 22, carbs: 6, fat: 8, unit: 'portion', amount: 1, gramsPerUnit: 200, image: 'https://picsum.photos/seed/scallionsea/100/100', cuisine: 'Shandong' },
  { id: 'sd7', name: 'Four Joy Meatballs', nameKey: 'fourJoyMeatballs', calories: 480, protein: 24, carbs: 12, fat: 38, unit: 'portion', amount: 1, gramsPerUnit: 300, image: 'https://picsum.photos/seed/meatballs/100/100', cuisine: 'Shandong' },
  { id: 'sd8', name: 'Shandong Pancakes', nameKey: 'shandongPancakes', calories: 250, protein: 8, carbs: 50, fat: 2, unit: 'unit', amount: 1, gramsPerUnit: 150, image: 'https://picsum.photos/seed/sdpancake/100/100', cuisine: 'Shandong' },
  { id: 'sd9', name: 'Braised Tofu with Seafood', nameKey: 'seafoodTofu', calories: 320, protein: 18, carbs: 12, fat: 22, unit: 'portion', amount: 1, gramsPerUnit: 350, image: 'https://picsum.photos/seed/seafoodtofu/100/100', cuisine: 'Shandong' },
  { id: 'sd10', name: 'Stir-fried Clams with Scallions', nameKey: 'friedClams', calories: 120, protein: 15, carbs: 5, fat: 4, unit: 'portion', amount: 1, gramsPerUnit: 300, image: 'https://picsum.photos/seed/clams/100/100', cuisine: 'Shandong' },

  // 苏菜 (Jiangsu)
  { id: 'js1', name: 'Lion\'s Head Meatballs', nameKey: 'lionsHead', calories: 420, protein: 20, carbs: 10, fat: 34, unit: 'portion', amount: 1, gramsPerUnit: 300, image: 'https://picsum.photos/seed/lionshead/100/100', cuisine: 'Jiangsu' },
  { id: 'js2', name: 'Yangzhou Fried Rice', nameKey: 'yangzhouRice', calories: 550, protein: 15, carbs: 85, fat: 16, unit: 'portion', amount: 1, gramsPerUnit: 400, image: 'https://picsum.photos/seed/yangzhourice/100/100', cuisine: 'Jiangsu' },
  { id: 'js3', name: 'Braised Pork with Brown Sauce', nameKey: 'braisedPorkJS', calories: 600, protein: 18, carbs: 15, fat: 52, unit: 'portion', amount: 1, gramsPerUnit: 250, image: 'https://picsum.photos/seed/braisedpork/100/100', cuisine: 'Jiangsu' },
  { id: 'js4', name: 'Squirrel-shaped Mandarin Fish', nameKey: 'squirrelFish', calories: 520, protein: 28, carbs: 45, fat: 24, unit: 'portion', amount: 1, gramsPerUnit: 450, image: 'https://picsum.photos/seed/squirrelfish/100/100', cuisine: 'Jiangsu' },
  { id: 'js5', name: 'Nanjing Salted Duck', nameKey: 'saltedDuck', calories: 320, protein: 28, carbs: 1, fat: 22, unit: 'portion', amount: 1, gramsPerUnit: 250, image: 'https://picsum.photos/seed/saltedduck/100/100', cuisine: 'Jiangsu' },
  { id: 'js6', name: 'Crystal Pork Trotters', nameKey: 'crystalPork', calories: 380, protein: 25, carbs: 2, fat: 30, unit: 'portion', amount: 1, gramsPerUnit: 200, image: 'https://picsum.photos/seed/trotters/100/100', cuisine: 'Jiangsu' },
  { id: 'js7', name: 'Wuxi Braised Spare Ribs', nameKey: 'wuxiRibs', calories: 550, protein: 22, carbs: 20, fat: 42, unit: 'portion', amount: 1, gramsPerUnit: 300, image: 'https://picsum.photos/seed/wuxiribs/100/100', cuisine: 'Jiangsu' },
  { id: 'js8', name: 'Braised Shredded Chicken with Ham', nameKey: 'shreddedChickenHam', calories: 280, protein: 32, carbs: 5, fat: 14, unit: 'portion', amount: 1, gramsPerUnit: 300, image: 'https://picsum.photos/seed/chickenham/100/100', cuisine: 'Jiangsu' },
  { id: 'js9', name: 'Pan-fried Pork Buns', nameKey: 'panFriedBuns', calories: 250, protein: 8, carbs: 28, fat: 12, unit: 'unit', amount: 1, gramsPerUnit: 80, image: 'https://picsum.photos/seed/friedbuns/100/100', cuisine: 'Jiangsu' },
  { id: 'js10', name: 'Braised River Eel', nameKey: 'braisedEel', calories: 450, protein: 25, carbs: 10, fat: 35, unit: 'portion', amount: 1, gramsPerUnit: 300, image: 'https://picsum.photos/seed/eel/100/100', cuisine: 'Jiangsu' },

  // 湘菜 (Hunan)
  { id: 'hn1', name: 'Steamed Fish Head with Chopped Chili', nameKey: 'fishHeadChili', calories: 380, protein: 35, carbs: 8, fat: 22, unit: 'portion', amount: 1, gramsPerUnit: 500, image: 'https://picsum.photos/seed/fishhead/100/100', cuisine: 'Hunan' },
  { id: 'hn2', name: 'Hunan Smoked Pork with Dried Tofu', nameKey: 'smokedPorkTofu', calories: 480, protein: 24, carbs: 10, fat: 38, unit: 'portion', amount: 1, gramsPerUnit: 300, image: 'https://picsum.photos/seed/smokedpork/100/100', cuisine: 'Hunan' },
  { id: 'hn3', name: 'Spicy Shredded Beef', nameKey: 'spicyBeef', calories: 350, protein: 30, carbs: 5, fat: 22, unit: 'portion', amount: 1, gramsPerUnit: 250, image: 'https://picsum.photos/seed/spicybeef/100/100', cuisine: 'Hunan' },
  { id: 'hn4', name: 'Stir-fried Pork with Chili', nameKey: 'porkChili', calories: 420, protein: 22, carbs: 6, fat: 34, unit: 'portion', amount: 1, gramsPerUnit: 300, image: 'https://picsum.photos/seed/porkchili/100/100', cuisine: 'Hunan' },
  { id: 'hn5', name: 'Mao\'s Braised Pork', nameKey: 'maosPork', calories: 650, protein: 18, carbs: 15, fat: 58, unit: 'portion', amount: 1, gramsPerUnit: 250, image: 'https://picsum.photos/seed/maospork/100/100', cuisine: 'Hunan' },
  { id: 'hn6', name: 'Griddle Cooked Cabbage', nameKey: 'griddleCabbage', calories: 180, protein: 4, carbs: 12, fat: 14, unit: 'portion', amount: 1, gramsPerUnit: 300, image: 'https://picsum.photos/seed/cabbage/100/100', cuisine: 'Hunan' },
  { id: 'hn7', name: 'Steamed Preserved Meat', nameKey: 'preservedMeat', calories: 550, protein: 20, carbs: 2, fat: 52, unit: 'portion', amount: 1, gramsPerUnit: 200, image: 'https://picsum.photos/seed/preserved/100/100', cuisine: 'Hunan' },
  { id: 'hn8', name: 'Spicy Chicken Gizzards', nameKey: 'chickenGizzards', calories: 280, protein: 35, carbs: 4, fat: 14, unit: 'portion', amount: 1, gramsPerUnit: 250, image: 'https://picsum.photos/seed/gizzards/100/100', cuisine: 'Hunan' },
  { id: 'hn9', name: 'Hunan Style Cauliflower', nameKey: 'hunanCauliflower', calories: 220, protein: 6, carbs: 15, fat: 16, unit: 'portion', amount: 1, gramsPerUnit: 350, image: 'https://picsum.photos/seed/cauliflower/100/100', cuisine: 'Hunan' },
  { id: 'hn10', name: 'Changsha Stinky Tofu', nameKey: 'stinkyTofu', calories: 150, protein: 8, carbs: 10, fat: 9, unit: 'portion', amount: 1, gramsPerUnit: 150, image: 'https://picsum.photos/seed/stinkytofu/100/100', cuisine: 'Hunan' },

  // 浙菜 (Zhejiang)
  { id: 'zj1', name: 'West Lake Vinegar Fish', nameKey: 'vinegarFish', calories: 280, protein: 32, carbs: 15, fat: 10, unit: 'portion', amount: 1, gramsPerUnit: 400, image: 'https://picsum.photos/seed/vinegarfish/100/100', cuisine: 'Zhejiang' },
  { id: 'zj2', name: 'Dongpo Pork', nameKey: 'dongpoPork', calories: 680, protein: 15, carbs: 12, fat: 64, unit: 'portion', amount: 1, gramsPerUnit: 250, image: 'https://picsum.photos/seed/dongpo/100/100', cuisine: 'Zhejiang' },
  { id: 'zj3', name: 'Longjing Shrimp', nameKey: 'longjingShrimp', calories: 180, protein: 28, carbs: 2, fat: 6, unit: 'portion', amount: 1, gramsPerUnit: 200, image: 'https://picsum.photos/seed/longjingshrimp/100/100', cuisine: 'Zhejiang' },
  { id: 'zj4', name: 'Beggar\'s Chicken', nameKey: 'beggarsChicken', calories: 450, protein: 35, carbs: 5, fat: 32, unit: 'portion', amount: 1, gramsPerUnit: 500, image: 'https://picsum.photos/seed/beggars/100/100', cuisine: 'Zhejiang' },
  { id: 'zj5', name: 'Braised Bamboo Shoots', nameKey: 'braisedBamboo', calories: 120, protein: 4, carbs: 15, fat: 6, unit: 'portion', amount: 1, gramsPerUnit: 300, image: 'https://picsum.photos/seed/bamboo/100/100', cuisine: 'Zhejiang' },
  { id: 'zj6', name: 'Fried Shrimps with Longjing Tea', nameKey: 'teaShrimps', calories: 160, protein: 25, carbs: 3, fat: 5, unit: 'portion', amount: 1, gramsPerUnit: 200, image: 'https://picsum.photos/seed/teashrimp/100/100', cuisine: 'Zhejiang' },
  { id: 'zj7', name: 'Steamed Pork with Preserved Vegetables', nameKey: 'porkPreservedVeg', calories: 520, protein: 20, carbs: 10, fat: 45, unit: 'portion', amount: 1, gramsPerUnit: 300, image: 'https://picsum.photos/seed/porkveg/100/100', cuisine: 'Zhejiang' },
  { id: 'zj8', name: 'Ningbo Tangyuan', nameKey: 'tangyuan', calories: 350, protein: 5, carbs: 65, fat: 8, unit: 'bowl', amount: 1, gramsPerUnit: 200, image: 'https://picsum.photos/seed/tangyuan/100/100', cuisine: 'Zhejiang' },
  { id: 'zj9', name: 'West Lake Beef Soup', nameKey: 'beefSoup', calories: 180, protein: 15, carbs: 10, fat: 8, unit: 'bowl', amount: 1, gramsPerUnit: 400, image: 'https://picsum.photos/seed/beefsoup/100/100', cuisine: 'Zhejiang' },
  { id: 'zj10', name: 'Braised Chicken with Chestnuts', nameKey: 'chickenChestnuts', calories: 380, protein: 28, carbs: 25, fat: 18, unit: 'portion', amount: 1, gramsPerUnit: 350, image: 'https://picsum.photos/seed/chestnuts/100/100', cuisine: 'Zhejiang' },

  // 闽菜 (Fujian)
  { id: 'fj1', name: 'Buddha Jumps Over the Wall', nameKey: 'buddhaJumps', calories: 600, protein: 45, carbs: 15, fat: 38, unit: 'portion', amount: 1, gramsPerUnit: 500, image: 'https://picsum.photos/seed/buddha/100/100', cuisine: 'Fujian' },
  { id: 'fj2', name: 'Fuzhou Fish Balls', nameKey: 'fishBalls', calories: 220, protein: 18, carbs: 15, fat: 10, unit: 'portion', amount: 1, gramsPerUnit: 250, image: 'https://picsum.photos/seed/fishballs/100/100', cuisine: 'Fujian' },
  { id: 'fj3', name: 'Sweet and Sour Pork with Lychee', nameKey: 'lycheePork', calories: 420, protein: 22, carbs: 35, fat: 22, unit: 'portion', amount: 1, gramsPerUnit: 300, image: 'https://picsum.photos/seed/lycheepork/100/100', cuisine: 'Fujian' },
  { id: 'fj4', name: 'Braised Sea Clams with Chicken Soup', nameKey: 'clamsChickenSoup', calories: 150, protein: 20, carbs: 5, fat: 5, unit: 'bowl', amount: 1, gramsPerUnit: 400, image: 'https://picsum.photos/seed/clamssoup/100/100', cuisine: 'Fujian' },
  { id: 'fj5', name: 'Oyster Omelet', nameKey: 'oysterOmelet', calories: 320, protein: 15, carbs: 25, fat: 18, unit: 'portion', amount: 1, gramsPerUnit: 250, image: 'https://picsum.photos/seed/oyster/100/100', cuisine: 'Fujian' },
  { id: 'fj6', name: 'Stir-fried Rice Vermicelli', nameKey: 'riceVermicelli', calories: 450, protein: 12, carbs: 75, fat: 12, unit: 'portion', amount: 1, gramsPerUnit: 350, image: 'https://picsum.photos/seed/vermicelli/100/100', cuisine: 'Fujian' },
  { id: 'fj7', name: 'Drunken Ribs', nameKey: 'drunkenRibs', calories: 480, protein: 24, carbs: 15, fat: 36, unit: 'portion', amount: 1, gramsPerUnit: 300, image: 'https://picsum.photos/seed/drunkenribs/100/100', cuisine: 'Fujian' },
  { id: 'fj8', name: 'Fujian Fried Rice', nameKey: 'fujianRice', calories: 520, protein: 18, carbs: 80, fat: 14, unit: 'portion', amount: 1, gramsPerUnit: 400, image: 'https://picsum.photos/seed/fujianrice/100/100', cuisine: 'Fujian' },
  { id: 'fj9', name: 'Braised Duck with Ginger', nameKey: 'gingerDuck', calories: 420, protein: 30, carbs: 5, fat: 32, unit: 'portion', amount: 1, gramsPerUnit: 350, image: 'https://picsum.photos/seed/gingerduck/100/100', cuisine: 'Fujian' },
  { id: 'fj10', name: 'Peanut Soup', nameKey: 'peanutSoup', calories: 280, protein: 8, carbs: 35, fat: 12, unit: 'bowl', amount: 1, gramsPerUnit: 250, image: 'https://picsum.photos/seed/peanutsoup/100/100', cuisine: 'Fujian' },

  // 徽菜 (Anhui)
  { id: 'ah1', name: 'Stinky Mandarin Fish', nameKey: 'stinkyFish', calories: 350, protein: 35, carbs: 5, fat: 22, unit: 'portion', amount: 1, gramsPerUnit: 450, image: 'https://picsum.photos/seed/stinkyfish/100/100', cuisine: 'Anhui' },
  { id: 'ah2', name: 'Huizhou Braised Pork', nameKey: 'huizhouPork', calories: 620, protein: 18, carbs: 10, fat: 56, unit: 'portion', amount: 1, gramsPerUnit: 250, image: 'https://picsum.photos/seed/huizhoupork/100/100', cuisine: 'Anhui' },
  { id: 'ah3', name: 'Li Hongzhang Hodgepodge', nameKey: 'liHongzhang', calories: 450, protein: 32, carbs: 15, fat: 28, unit: 'portion', amount: 1, gramsPerUnit: 500, image: 'https://picsum.photos/seed/hodgepodge/100/100', cuisine: 'Anhui' },
  { id: 'ah4', name: 'Braised Pigeon', nameKey: 'braisedPigeon', calories: 320, protein: 28, carbs: 2, fat: 22, unit: 'portion', amount: 1, gramsPerUnit: 300, image: 'https://picsum.photos/seed/pigeon/100/100', cuisine: 'Anhui' },
  { id: 'ah5', name: 'Bamboo Shoots with Ham', nameKey: 'bambooHam', calories: 220, protein: 12, carbs: 10, fat: 15, unit: 'portion', amount: 1, gramsPerUnit: 300, image: 'https://picsum.photos/seed/bambooham/100/100', cuisine: 'Anhui' },
  { id: 'ah6', name: 'Fried Hairy Tofu', nameKey: 'hairyTofu', calories: 180, protein: 12, carbs: 8, fat: 12, unit: 'portion', amount: 1, gramsPerUnit: 200, image: 'https://picsum.photos/seed/hairytofu/100/100', cuisine: 'Anhui' },
  { id: 'ah7', name: 'Steamed Partridge', nameKey: 'steamedPartridge', calories: 280, protein: 30, carbs: 1, fat: 18, unit: 'portion', amount: 1, gramsPerUnit: 300, image: 'https://picsum.photos/seed/partridge/100/100', cuisine: 'Anhui' },
  { id: 'ah8', name: 'Huizhou Style Tofu', nameKey: 'huizhouTofu', calories: 250, protein: 15, carbs: 12, fat: 16, unit: 'portion', amount: 1, gramsPerUnit: 300, image: 'https://picsum.photos/seed/huizhoutofu/100/100', cuisine: 'Anhui' },
  { id: 'ah9', name: 'Braised Civet Cat with Bamboo Shoots', nameKey: 'civetCat', calories: 400, protein: 35, carbs: 8, fat: 25, unit: 'portion', amount: 1, gramsPerUnit: 400, image: 'https://picsum.photos/seed/civet/100/100', cuisine: 'Anhui' },
  { id: 'ah10', name: 'Egg Dumplings', nameKey: 'eggDumplings', calories: 220, protein: 15, carbs: 10, fat: 14, unit: 'portion', amount: 1, gramsPerUnit: 200, image: 'https://picsum.photos/seed/eggdumplings/100/100', cuisine: 'Anhui' },

  // 家常菜 (Home-style)
  { id: 'hs1', name: 'Tomato Egg Stir-fry', nameKey: 'tomatoEggStirfry', calories: 180, protein: 10, carbs: 8, fat: 12, unit: 'portion', amount: 1, gramsPerUnit: 250, image: 'https://picsum.photos/seed/tomatoegg/100/100', cuisine: 'Home-style' },
  { id: 'hs2', name: 'Stir-fried Broccoli with Garlic', nameKey: 'garlicBroccoli', calories: 120, protein: 4, carbs: 10, fat: 8, unit: 'portion', amount: 1, gramsPerUnit: 250, image: 'https://picsum.photos/seed/garlicbroccoli/100/100', cuisine: 'Home-style' },
  { id: 'hs3', name: 'Scrambled Eggs with Scallions', nameKey: 'scallionEggs', calories: 210, protein: 12, carbs: 2, fat: 18, unit: 'portion', amount: 1, gramsPerUnit: 150, image: 'https://picsum.photos/seed/scallioneggs/100/100', cuisine: 'Home-style' },
  { id: 'hs4', name: 'Braised Eggplant', nameKey: 'braisedEggplant', calories: 250, protein: 3, carbs: 15, fat: 20, unit: 'portion', amount: 1, gramsPerUnit: 300, image: 'https://picsum.photos/seed/eggplant/100/100', cuisine: 'Home-style' },
  { id: 'hs5', name: 'Stir-fried Shredded Potato', nameKey: 'shreddedPotato', calories: 150, protein: 2, carbs: 30, fat: 3, unit: 'portion', amount: 1, gramsPerUnit: 250, image: 'https://picsum.photos/seed/potato/100/100', cuisine: 'Home-style' },
  { id: 'hs6', name: 'Cola Chicken Wings', nameKey: 'colaWings', calories: 450, protein: 28, carbs: 15, fat: 32, unit: 'portion', amount: 1, gramsPerUnit: 300, image: 'https://picsum.photos/seed/colawings/100/100', cuisine: 'Home-style' },
  { id: 'hs7', name: 'Stir-fried Green Beans with Minced Pork', nameKey: 'greenBeansPork', calories: 320, protein: 15, carbs: 12, fat: 24, unit: 'portion', amount: 1, gramsPerUnit: 300, image: 'https://picsum.photos/seed/greenbeans/100/100', cuisine: 'Home-style' },
  { id: 'hs8', name: 'Steamed Egg Custard', nameKey: 'eggCustard', calories: 120, protein: 8, carbs: 2, fat: 9, unit: 'bowl', amount: 1, gramsPerUnit: 200, image: 'https://picsum.photos/seed/custard/100/100', cuisine: 'Home-style' },
  { id: 'hs9', name: 'Braised Chicken with Potatoes', nameKey: 'chickenPotatoes', calories: 420, protein: 25, carbs: 35, fat: 20, unit: 'portion', amount: 1, gramsPerUnit: 400, image: 'https://picsum.photos/seed/chickenpotato/100/100', cuisine: 'Home-style' },
  { id: 'hs10', name: 'Stir-fried Seasonal Greens', nameKey: 'seasonalGreens', calories: 80, protein: 3, carbs: 5, fat: 6, unit: 'portion', amount: 1, gramsPerUnit: 250, image: 'https://picsum.photos/seed/greens/100/100', cuisine: 'Home-style' },
  { id: 'hs11', name: 'Steamed Pork with Rice Flour', nameKey: 'porkRiceFlour', calories: 550, protein: 18, carbs: 25, fat: 45, unit: 'portion', amount: 1, gramsPerUnit: 300, image: 'https://picsum.photos/seed/porkrice/100/100', cuisine: 'Home-style' },
  { id: 'hs12', name: 'Stir-fried Pork Liver', nameKey: 'porkLiver', calories: 220, protein: 28, carbs: 5, fat: 10, unit: 'portion', amount: 1, gramsPerUnit: 200, image: 'https://picsum.photos/seed/liver/100/100', cuisine: 'Home-style' },
  { id: 'hs13', name: 'Braised Hairtail Fish', nameKey: 'hairtailFish', calories: 320, protein: 30, carbs: 8, fat: 18, unit: 'portion', amount: 1, gramsPerUnit: 350, image: 'https://picsum.photos/seed/hairtail/100/100', cuisine: 'Home-style' },
  { id: 'hs14', name: 'Stir-fried Eggs with Leeks', nameKey: 'leekEggs', calories: 190, protein: 11, carbs: 4, fat: 15, unit: 'portion', amount: 1, gramsPerUnit: 200, image: 'https://picsum.photos/seed/leekeggs/100/100', cuisine: 'Home-style' },
  { id: 'hs15', name: 'Braised Meatballs with Vegetables', nameKey: 'meatballsVeg', calories: 380, protein: 22, carbs: 12, fat: 28, unit: 'portion', amount: 1, gramsPerUnit: 300, image: 'https://picsum.photos/seed/meatballveg/100/100', cuisine: 'Home-style' },

  // 主食 (Staples)
  { id: 'st1', name: 'White Rice', nameKey: 'whiteRice', calories: 130, protein: 2.7, carbs: 28, fat: 0.3, unit: 'g', amount: 100, image: 'https://picsum.photos/seed/whiterice/100/100', cuisine: 'Staples' },
  { id: 'st2', name: 'Brown Rice', nameKey: 'brownRice', calories: 111, protein: 2.6, carbs: 23, fat: 0.9, unit: 'g', amount: 100, image: 'https://picsum.photos/seed/brownrice/100/100', cuisine: 'Staples' },
  { id: 'st3', name: 'Mantou (Steamed Bun)', nameKey: 'mantou', calories: 220, protein: 7, carbs: 45, fat: 1, unit: 'unit', amount: 1, gramsPerUnit: 100, image: 'https://picsum.photos/seed/mantou/100/100', cuisine: 'Staples' },
  { id: 'st4', name: 'Noodles (Plain)', nameKey: 'plainNoodles', calories: 140, protein: 5, carbs: 28, fat: 0.5, unit: 'g', amount: 100, image: 'https://picsum.photos/seed/plainnoodles/100/100', cuisine: 'Staples' },
  { id: 'st5', name: 'Congee (Plain)', nameKey: 'plainCongee', calories: 50, protein: 1, carbs: 11, fat: 0.1, unit: 'g', amount: 100, image: 'https://picsum.photos/seed/plaincongee/100/100', cuisine: 'Staples' },
  { id: 'st6', name: 'Sweet Potato', nameKey: 'sweetPotato', calories: 86, protein: 1.6, carbs: 20, fat: 0.1, unit: 'g', amount: 100, image: 'https://picsum.photos/seed/sweetpotato/100/100', cuisine: 'Staples' },
  { id: 'st7', name: 'Corn', nameKey: 'corn', calories: 96, protein: 3.4, carbs: 21, fat: 1.5, unit: 'g', amount: 100, image: 'https://picsum.photos/seed/corn/100/100', cuisine: 'Staples' },
  { id: 'st8', name: 'Whole Wheat Bread', nameKey: 'wholeWheatBread', calories: 250, protein: 12, carbs: 45, fat: 3, unit: 'g', amount: 100, image: 'https://picsum.photos/seed/wheatbread/100/100', cuisine: 'Staples' },
  { id: 'st9', name: 'Millet Congee', nameKey: 'milletCongee', calories: 60, protein: 1.5, carbs: 12, fat: 0.5, unit: 'g', amount: 100, image: 'https://picsum.photos/seed/millet/100/100', cuisine: 'Staples' },
  { id: 'st10', name: 'Buckwheat Noodles', nameKey: 'buckwheatNoodles', calories: 120, protein: 5, carbs: 25, fat: 0.5, unit: 'g', amount: 100, image: 'https://picsum.photos/seed/buckwheat/100/100', cuisine: 'Staples' },
  { id: 'st11', name: 'You Tiao (Deep-fried Dough Stick)', nameKey: 'youTiao', calories: 300, protein: 5, carbs: 35, fat: 16, unit: 'unit', amount: 1, gramsPerUnit: 80, image: 'https://picsum.photos/seed/youtiao/100/100', cuisine: 'Staples' },
  { id: 'st12', name: 'Shao Mai', nameKey: 'shaoMai', calories: 150, protein: 8, carbs: 20, fat: 5, unit: 'unit', amount: 1, gramsPerUnit: 50, image: 'https://picsum.photos/seed/shaomai/100/100', cuisine: 'Staples' },

  // 小吃 (Snacks)
  { id: 'sn1', name: 'Pan-fried Dumplings', nameKey: 'friedDumplings', calories: 250, protein: 10, carbs: 25, fat: 12, unit: 'portion', amount: 1, gramsPerUnit: 150, image: 'https://picsum.photos/seed/frieddumplings/100/100', cuisine: 'Snacks' },
  { id: 'sn2', name: 'Spring Rolls', nameKey: 'springRolls', calories: 180, protein: 4, carbs: 20, fat: 10, unit: 'unit', amount: 1, gramsPerUnit: 60, image: 'https://picsum.photos/seed/springrolls/100/100', cuisine: 'Snacks' },
  { id: 'sn3', name: 'Beef Jerky', nameKey: 'beefJerky', calories: 410, protein: 33, carbs: 11, fat: 25, unit: 'g', amount: 100, image: 'https://picsum.photos/seed/jerky/100/100', cuisine: 'Snacks' },
  { id: 'sn4', name: 'Roasted Sunflower Seeds', nameKey: 'sunflowerSeeds', calories: 580, protein: 20, carbs: 20, fat: 50, unit: 'g', amount: 100, image: 'https://picsum.photos/seed/seeds/100/100', cuisine: 'Snacks' },
  { id: 'sn5', name: 'Hawthorn Flakes', nameKey: 'hawthornFlakes', calories: 350, protein: 1, carbs: 85, fat: 0.5, unit: 'g', amount: 100, image: 'https://picsum.photos/seed/hawthorn/100/100', cuisine: 'Snacks' },
  { id: 'sn6', name: 'Spicy Gluten (La Tiao)', nameKey: 'laTiao', calories: 450, protein: 8, carbs: 50, fat: 25, unit: 'g', amount: 100, image: 'https://picsum.photos/seed/latiao/100/100', cuisine: 'Snacks' },
  { id: 'sn7', name: 'Mooncake', nameKey: 'mooncake', calories: 400, protein: 6, carbs: 55, fat: 18, unit: 'unit', amount: 1, gramsPerUnit: 100, image: 'https://picsum.photos/seed/mooncake/100/100', cuisine: 'Snacks' },
  { id: 'sn8', name: 'Zongzi', nameKey: 'zongzi', calories: 350, protein: 8, carbs: 65, fat: 6, unit: 'unit', amount: 1, gramsPerUnit: 200, image: 'https://picsum.photos/seed/zongzi/100/100', cuisine: 'Snacks' },
  { id: 'sn9', name: 'Sesame Balls', nameKey: 'sesameBalls', calories: 280, protein: 4, carbs: 40, fat: 12, unit: 'unit', amount: 1, gramsPerUnit: 80, image: 'https://picsum.photos/seed/sesameballs/100/100', cuisine: 'Snacks' },
  { id: 'sn10', name: 'Candied Haws', nameKey: 'candiedHaws', calories: 220, protein: 0.5, carbs: 55, fat: 0.2, unit: 'stick', amount: 1, gramsPerUnit: 150, image: 'https://picsum.photos/seed/candiedhaws/100/100', cuisine: 'Snacks' },
  { id: 'sn11', name: 'Shaobing (Sesame Cake)', nameKey: 'shaoBing', calories: 280, protein: 6, carbs: 40, fat: 12, unit: 'unit', amount: 1, gramsPerUnit: 100, image: 'https://picsum.photos/seed/shaobing/100/100', cuisine: 'Snacks' },
  { id: 'sn12', name: 'Fried Dough Twist (Ma Hua)', nameKey: 'maHua', calories: 450, protein: 5, carbs: 60, fat: 22, unit: 'unit', amount: 1, gramsPerUnit: 100, image: 'https://picsum.photos/seed/mahua/100/100', cuisine: 'Snacks' },
  { id: 'sn13', name: 'Beef Offal Soup', nameKey: 'beefOffalSoup', calories: 320, protein: 25, carbs: 5, fat: 22, unit: 'bowl', amount: 1, gramsPerUnit: 400, image: 'https://picsum.photos/seed/offalsoup/100/100', cuisine: 'Snacks' },
];

export const RECIPES: Recipe[] = [
  // Breakfast
  { 
    id: 'r1', 
    name: 'Congee with Pork & Egg', 
    nameKey: 'congeePorkEgg',
    calories: 250, 
    time: '30 min', 
    difficulty: 'Medium', 
    image: 'https://picsum.photos/seed/congee/400/300', 
    category: 'Breakfast',
    ingredients: ['1/2 cup Rice', '100g Pork', '1 Century Egg', 'Ginger', 'Scallions', 'Salt'],
    instructions: ['Wash rice and boil with 6 cups of water.', 'Simmer for 20 mins until creamy.', 'Add sliced pork and chopped century egg.', 'Season with salt and ginger, garnish with scallions.']
  },
  { 
    id: 'r2', 
    name: 'Scallion Pancakes', 
    nameKey: 'scallionPancakes',
    calories: 310, 
    time: '20 min', 
    difficulty: 'Medium', 
    image: 'https://picsum.photos/seed/pancake/400/300', 
    category: 'Breakfast',
    ingredients: ['2 cups Flour', '1 cup Hot Water', '1/2 cup Scallions', 'Sesame Oil', 'Salt'],
    instructions: ['Mix flour and water to make dough.', 'Roll out thin, brush with oil, salt, and scallions.', 'Roll up and flatten again.', 'Pan-fry until golden brown on both sides.']
  },
  // Lunch
  { 
    id: 'r3', 
    name: 'Kung Pao Chicken', 
    nameKey: 'kungPaoChicken',
    calories: 420, 
    time: '20 min', 
    difficulty: 'Medium', 
    image: 'https://picsum.photos/seed/kungpao/400/300', 
    category: 'Lunch',
    ingredients: ['300g Chicken', '1/2 cup Peanuts', 'Dried Chilies', 'Soy Sauce', 'Vinegar', 'Sugar'],
    instructions: ['Dice chicken and marinate with soy sauce.', 'Stir-fry chicken until white.', 'Add chilies and peanuts.', 'Pour in sauce mixture (soy sauce, vinegar, sugar) and thicken.']
  },
  { 
    id: 'r4', 
    name: 'Tomato Egg Stir-fry', 
    nameKey: 'tomatoEggStirfry',
    calories: 180, 
    time: '10 min', 
    difficulty: 'Easy', 
    image: 'https://picsum.photos/seed/tomatoegg/400/300', 
    category: 'Lunch',
    ingredients: ['3 Eggs', '2 Tomatoes', '1 tsp Sugar', 'Salt', 'Scallions'],
    instructions: ['Scramble eggs and set aside.', 'Sauté sliced tomatoes until soft.', 'Mix eggs back in.', 'Add salt, sugar, and scallions.']
  },
  // Dinner
  { 
    id: 'r5', 
    name: 'Mapo Tofu', 
    nameKey: 'mapoTofu',
    calories: 280, 
    time: '15 min', 
    difficulty: 'Medium', 
    image: 'https://picsum.photos/seed/mapotofu/400/300', 
    category: 'Dinner',
    ingredients: ['1 block Soft Tofu', '50g Minced Beef', 'Doubanjiang', 'Sichuan Peppercorns', 'Garlic', 'Ginger'],
    instructions: ['Sauté beef with garlic and ginger.', 'Add doubanjiang and stir until red oil appears.', 'Add tofu cubes and a bit of water.', 'Simmer for 5 mins, sprinkle with peppercorn powder.']
  },
  { 
    id: 'r6', 
    name: 'Steamed Fish', 
    nameKey: 'steamedFish',
    calories: 220, 
    time: '15 min', 
    difficulty: 'Easy', 
    image: 'https://picsum.photos/seed/steamedfish/400/300', 
    category: 'Dinner',
    ingredients: ['1 Whole Fish', 'Ginger', 'Scallions', 'Soy Sauce', 'Hot Oil'],
    instructions: ['Place fish on a plate with ginger slices.', 'Steam for 8-10 mins.', 'Discard liquid, add fresh scallions and soy sauce.', 'Pour smoking hot oil over the fish.']
  },
  // Snacks / Late Night
  { 
    id: 'r7', 
    name: 'Wonton Soup', 
    nameKey: 'wontonSoup',
    calories: 240, 
    time: '20 min', 
    difficulty: 'Medium', 
    image: 'https://picsum.photos/seed/wonton/400/300', 
    category: 'Late Night',
    ingredients: ['Wonton Wrappers', 'Minced Pork', 'Shrimp', 'Seaweed', 'Dried Shrimp', 'Sesame Oil'],
    instructions: ['Wrap pork and shrimp in wrappers.', 'Boil wontons until they float.', 'Prepare bowl with seaweed, dried shrimp, and hot water.', 'Add wontons and sesame oil.']
  },
  { 
    id: 'r8', 
    name: 'Hot & Sour Noodles', 
    nameKey: 'hotSourNoodles',
    calories: 350, 
    time: '10 min', 
    difficulty: 'Easy', 
    image: 'https://picsum.photos/seed/sournoodles/400/300', 
    category: 'Late Night',
    ingredients: ['Sweet Potato Noodles', 'Vinegar', 'Chili Oil', 'Peanuts', 'Coriander', 'Soy Sauce'],
    instructions: ['Boil noodles until soft.', 'Mix vinegar, soy sauce, and chili oil in a bowl.', 'Add noodles and some cooking water.', 'Top with peanuts and coriander.']
  }
];

export const DAILY_TARGETS = {
  calories: 2200,
  protein: 150,
  carbs: 250,
  fat: 70,
  gender: 'male',
  weight: 70,
  waterTarget: 2000,
};
