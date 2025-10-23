<!-- Redux -->
=> "Redux" is also a library of "react",
and as we know library makes our work more easy and simple to use.
=> Used to do "state-management" more easy.
=> We have earlier faced problem of "props-drilling" and solved it
using "contex-API" concept.
=> But,that is not as much easy to use to solve this problem.
=> Means, hum "props-drilling" ki problem ko solve toh kr pa rhe the 
context API ki help se but wo bhi ek best easy aur simple way nhi h.
=> So, ussi same problem ko solve krne k liye h apne pass "Redux" in more
easy and simple way.
=> Yhe concept apne advanced projects k liye jada important h aur 
companies mein use hota h isliye padhnge apne otherwise aap same work "us-context API 
se bhi kr skte ho.

=> Humne "state-lifitng" concept use krke kra tha same problem solve phele, 
but "Redux" kheta h mein tumhe yhe bhi krne se mna krunga, tum yhe mat kro use "state-lifitng" wala jhamela.

<!--Redux-concept -->
=> Redux kheta h aap koi bhi state apne component k andar create mat kro.
=> Aapko ek "global object" mein create krne h saare states ko jisko humne
naam de rkha h "Store".

<!-- Store -->
=> 'Store' object ko issa smjho ki yhe ek "Centerlised" database h aur iska 
access sab component files k pass hoga.
=> For example: "count" state varible create krna h ek fn component k liye,
toh wo hum uss component file mein na krke apne "Global object" => Store mein krenge 
create usko aur ab uss state varible ko koi bhi access kr skta he easily.
=> Ab hume na hi "props-drilling" krne ki need h aur na hi "state-lifiting" ki need h.

=> Ab, iss count wala ka logic kya hum sab separte component mein likhe jo isko
use krenge ??
=> No, bcoz ho skta h accedental change kr de koi, like: count+1 krna tha but kisi file mein count+2 ho gya, so isliye hum iss count waale ka logic iss way mein likhna h ki koi direct isko change na kr skhe.
=> Aur yhe accedental changes ko debug krna bhi bda hard ho jaata h.
=> Jese hum OOPS mein krte h apne saare varible ko private bnate h aur fn ko public taaki koi inn values k logic ko kudh se glti se na change kr dein.

=> So, we will write those logic like increment and decrement in this "Store" and just call these fn increment() or decrement() in those component files where we want to use them.
=> Hence, our problem solved. Isse apna logic bhi fix rha koi accidentally change nhi kr paayega.

=> One one main point is there, let suppose "fibonnaci" series k liye ek state variable create kiya aur agar sab component apna apna logic likhne lg gye toh to ho kaam kharab, mtlb kisi ne recursive approch lgyi kisi ne isse kharab appproach lgyi aur optimization 
nhi lgaya toh yhe bhi bdi samasya h. Isliye yhe logic wala part apne 
iss "Store" mein hi likh dnege optimized taaki sab same logic ko use kr le direct call krke bas.
=> Hence, inhi functions ko jinka logic hum "Store" mein likhnge inhi ko apne khete h "Reducer".

<!-- Reducer -->
=> Wo saare fn jo apne "Store" mein bne hue h, unn sabko ek technical term 
de diya ba "Reducer"

=> Ek aur technical term aata h isme "Dispatch"

<!-- Dispatch -->
=> Jab koi component call krega uss fn ko jo apna "Store" mein likha hua h toh
usko wha tk le jaane k liye apna "dispatch" help krta h.

Syntax:-
  
  => dispatch(Increment());

=> Means, apn ne disptach k andar call kr liya apne fn ko.

=> Means yha kya ho rha, mein jab onlick krunga tb iss "Increment()" call ko le jana apne "Store" waale uss fn k pass jha Increment likha h.
=> Means yhe dispatch l jaayega iss call ko store k pass aur store smjh jaayega accha
increment krna h, lo kr diya increment.
=> Fhir finally wo uss state ki value change kr dega acc to that Increment fn logic.

=> "Dispatch" ka use isliye krna pad rha h bcoz yhe fn apne uss component mein nhi 
likhe h, unka logic uss "store" mein likha hua h isliye us store ko btana padega ki kisi
component ne mere andar pde kisi fn ko call kiya h, toh wo kaam apna "dispatch" krta h.


<!-- Big Problem -->
=> Jese upar apn n 2 fn increment  & decrement ka example liya jo ek apna fn component use kr rha h unn reducer functions aur uss count state varible ko.
=> Same maan lo ek aur apna component h jo let suppose apna add to cart aur remove to cart k liye bna h.
=> Ab iss component k liye bhi ek state aur 2 functions bne ho jha logic likha ho
unka.
=> Mein same state varible count naam rkhna chaata hu aur same Increment aur decrement fn k name rkhna chaata hu.
=> But, ab yha samsya aagyi as already phele se apna Increment & Decrement & Count state bna hua h jha count+1 & count-1 ho rha h aur let suppose ek hypotheotrically maan lete h apne Cart waale mein count+2 aur count-2 krna chaate h.
=> Toh ab uss Store ko kese pta chalega ki konsa fn aur state varible use krna h uss component k liye jab wo component call kr rha h unn fn ko as same name h fn aur state varible ka.

=> Ab kuch jane bolnege naam alag use kr lo state aur fn ka, lekin bhai mein kyu
alag ajeeb sa naam rkhu, mere liye aur baakiyon k liye toh yhe count, increment, decrement naam smjhna jada asaan h. Inn name se direct pta lg rha h ki kya kaam ho rha h.

=> So, issi problem ko solve krne k liye aata h apna "Slice".

<!-- Slice -->
=> We will make that "Store" in different "Slices" parts.
=> Means alag alag spaces ban diye apne iss store mein issi ko slice bolte h.
=> In this above example:- Slice 1 & Slice 2 & write those fn and state in these slices.
=> For our first counter component will write that count state and those reducer: increment & decrement in that slice 1.
=> And for second component cart, we will write those count & reducer: increment & decrement in that slice 2.
=> Ab jab bi aap call kroge unn functions ko dispatch k saath tb yhe slice bhi include rhega uske saath taaki yhe pta chal skhe apne store ko ki konse waale slice ke state varible aur fn ko use krna chaata h yhe particular component.

=> Now ek important point aata h yha ki apne slices k naam "unique hone chaiye.

=> Obivioulsy kuch to unique btana padega na taaki apne differentiate kr skhe same fn k name aur same state name waalo ko. Jab same fn name aur state waalo ko allow krne k liye unko alag alag hisse me likh rhe h toh unn hisso ka naam to alg krna hi padega, otherwise fhir whi same name waali samsya aajyegi store kese pta krega konse waale slice k andar ka maal chaiye uss component ko.

=> Hence, our problem solved.

=> Humne just apna common sense use kiya krke solve kri h problem yhe kuch rocket science nhi h isme, just a "first thought principle" use kiya h jo harr koi sochega pheli baari.

<!-- General doubt: H.W -->
=> Baaki team ko kese pta lagega ki same slice name already exist krta h yha nhi taaki same slice name wo na rkh skhe apne slice ka.
=> Yhe homework ka part h isko baad m krte h apne lec k baad.

<!-- Remember this -->
=> Redux apna only react k saath hi nhi balki baakiyon k saath bhi use hoti h.

=> Now need to install 2 things:-
1. React-redux  => iska kaam h wo store ko react k saath interact krwana
2. Redux-toolkit => iska kaam h yhe strore slices wgrh create krna

<!-- Install React-redux & Redux-tookit Steps -->
1. npm install react-redux
2. npm install @reduxjs/toolkit

<!-- Now, let do practical -->
=> Make a counting component for increment, decrement & reset btn's

<!-- STEPS -->
1. 
=> Now will create slices:-
   => Make a file let name as "Slicer1"
   => Now in this file will import :-

2. 
   import {createSlice} from "@reduxjs/toolkit";

3. 
   => Ab iss createSlice ko use kr skte,
   aur yhe apne ko ek object return krke deti h.

   const reactSlicer = createSlice({
    
})

=> Iss return object ko jo createSlice se aarha h usko as "reactSlicer" varible m pass kr diya apn ne.

4. 
=> Ab apne iss slice k andar banynge apne state aur reducer fn as an object:-
=> Sabse phele slice name.
=> Fhir intitalState jisme apne state varible aur uski inital value rhegi.
=> Fhir apne reducers jisme apne fn honge.
=> Like below:-

    const reactSlicer = createSlice({
    name:"slicer1",
    initialState:{count:0},
    reducers:{
        Increment: (state)=>{state.count=state.count+1}
    }
})

=> Yha upar "Increment" fn lega ek apna "callback" fn jisme apne intialState ki value rheti h, "initialState" mein count ki value di h as obj but kisi bhi form m de skte h jaruri nhi h obj m hi dena.
=> Yha callback mein apne ko yhe initialState laake dega, means yhe "intialState" wala poora obj chala jaayega iss "state" mein jo iss callback k andar likha h.
=> Aur ab iss "state" mein hume "count" ki value ko access krna h toh "state.count" krke access kr skte h aur iski value ka increment kr denge.
=> Similarly, "Decrement" wala bhi banega logic in this "reducers":-

   Decrement: (state)=>{state.count=state.count-1},

=> And next "Reset":-

   Reset: (State)=>{state.count=0}.

=> Means, main kaam yhe apna callback fn kr rha h apn ko wo latest state count ki value laake de rha h, jese apne digital clock k time kr rh the useState k callback se latest prev time mil rha tha same whi concept yha use ho rha h.

=> Hence, slice creation wala kaam toh ho gya apna.

=> But, "Store" toh bnaya nhi h abhi, store k andar hi toh slice ko rkhnege apne.
=> So, let's create our "store".

<!--Store Creation Process -->
1. Make a global js file jisme apna store create krenge apne, let file name as "Store.js".
2. Ab store create krne k liye import krenge apne "configureStore" ko, aur yhe bhi apna "@reduxjs/toolkit" se hi aayega.

 => Means, jo bhi create krenge wo "@reduxjs/toolkit" se hi aayega.

 => import {configureStore} from "@reduxjs/toolkit";

3. Ab yhe "configureStore" bhi apne ko ek object return krta h, let usko apne kisi ek varible mein le lete h "stores".

  const store = configureStore({
    
})

4. Ab iske andar bhi apna "reducer" hota h aur isme
apn ko values ko dena h apni, valu means apne slicer ko.
=> Slicer ko rkhane ka mtlb hume just wo "Slicer" and "Reducers" ko match krwana hota h bas jo uss slicer me pde h, baaki ka yhe "store" sab kuch handle kr dega.
=> Means, apne "Slicer1.js" k andar jo "reactSlicer" pda h uske andar jo "Reducers" h usko use krna h h apne iss "Reducer' ko jo "Store.js" mein h.
=> So, export kr denge uss "Reducers" ko phele apne jo "Slicer1.js" mein h fhir import kr lenge "Store.js" mein.

  => export default reactSlicer.reducer; 

  => import slice1Reducer from "./Slicer1;

=> Yhe "slice1Reducer" bas kuch bhi essyi naam de diya h, aap apne acc. kuch bhi deskte ho.

5. Now, apne "Store" ke "Reducer" mein apne ko "Slicename" & uske corresponding "Reducer" ko apne store mein rkhna padega.
=> Means uss slicers ko configuration krana padega apne iss store k saath.
=> Like below:-

  const store = configureStore({

    reducer:{
        slice1 : slice1Reducer,
    }

})
=> Similary agar slice2 koi bnaya h alag file mein toh usko bhi yha configure kra denge store mein with it's reducer & so on....
=> like:-

   => const store = configureStore({

    reducer:{
        slice1 : slice1Reducer,
        slice2 : slice2Reducer
    }

})

<!-- Advantages Or can say general doubt -->
=> Bcoz, it's looks very clean
=> And most importantly ab jab fn call tb dispatch k saath slice bhi attach hoga aur iss store file mein jaake pta chal jaayega usko ki konse slice k reducer fn ko use krna h.
=> And one more thing jo apna doubt tha ki kese pta lagega baaki team ko ki iss name ka slice already bna hua h, yhe bhi ab easily iss store k andar pde reducer m jo slice_name:slicereducer pda h isse slice name ko wo check kr lega ki phele se bna hua h iss name se toh ab apn nhi bna skte same name se.


=> Hence, ab yhe store global file ko koi bhi component accees kr skta h easily, component mtlb our fn components files.
=> Ek hi store banega poore project k liye bas.


6. Now, need to export this store also, will write:-
   
    => export default Store;


<!-- Now main Question -> Ab inn state count ki value ko read or access kese krein apne 
iss Counter component mein ? -->
=> By the help of "useSelector hook "

<!-- useSelector hook -->
=> Now we have to use "useSelector" hook to get access of those state 
which are in "store".

7. Will Import useSelecter hook from "react-redux":- 

 => import {useSelector} from "react-redux"

 => Means, hume store creation wala part toh "Redux-toolkit" ki help se krna h.
 => And react ke code ko jab bhi baat krwani h reduc se toh "react-redux" ki help 
 leni padegi. Jesa ki yhe Counter wala component h jisme apna react code h and apne redux se baat krana chaate h.

 8. Now can use useSelector to read data drom that store:-

   => this useSelector will also take a callback fn and will return as that state
   value data which is in store.
   => Like below:-

         const count = useSelector((state)=>state.slice1.count);

   => Here, in this abve line we are using useSelector hook which needs 
   a callback fn.
   => Agar apn ko ek global object mil jaaye jha saare state ki values ho to
   mja aajye.
   => So, this "state" here behaves as "global object" where all state 
   information is present.
   => That's why we had wrriten like:- state.selice.count above as in this 
   state global object there are many state values present in there respective slices.

   => Hum isko interannly as isse maan skte h jese niche likha h apn ne as obj k andar obj:-

      const state = {
         slice1:{
            count:0,
            name:"Umar",
         },
         slice2:{
            count:2,
            name:"rohit",
         }
      }
   
  => Means, we can say that this "useSelector" will give us a "global state obj"
  where all the information of states are there.
  => Can give any name to this global obj, jese yha "state" naam diya h 

9. 
  => Now, ek aur apna doubt tha wo "dispatch" kha se aata tha:- 
  => Yhe apne "useDispatch" hook se aata tha from "react-redux"
  => yhe bhi isliye aata h bcoz apne react ki baat redux se kraana chaate h mtlb apne store se.

  => So, will write:-

    => import {useDispatch} from "react-redus";

10. Now, will use this dispatch:-
    
    => dispatch ko phele kisi variable m daal dete h call krke:-

   const dispatch = useDispatch()

11. Ab, bas apna "Event" and "callback" use kr  lenge buttons pr and
unn functions Increment, dec.. and restore ko call kr lenge with dispatch, 
jesa humne suru m padha tha ki dispatch k saath call krenge fn ko:-

 =>   <button onClick={()=>dispatch(Increment())}>Increment</button>
        <button onClick={()=>dispatch(Decrement())}>Decrement</button>
        <button onClick={()=>dispatch(Reset())}>Reset</button>

<!-- Problem -->
 => But, yhe smjhega kese yhe increment, decrement, reset h kya ??
 => Uske liye apn ko inn functions ko lana padega apne slice se,
 so will write in slicer1.js:-

12. export const {Increment,Decrement,Reset} = reactSlicer.actions;

   => This "reactSlicer.actions" laake dega apne ko yhe reducer functions.
   => And fhir apne export kr liya {...} iss format m jese krte h apne
   ek saath export aur import curly braces mein same wese.
   => Isse apne wo saare fn jo reducer me bnae h in this slicer wo
   export ho jaynge ab inko us kr lenge apne component mein.  

13. Import {Increment,Decrement,Reset} from "./Slicer1"

   => Ab humne import kr liya apne "Counter" coponent mein inko taaki
   smjh paaye jab call kr rhe the button mein inko with dispatch upar apne.


14. Now, last step remaining, will use "provider" in "App.js" file
and import that "store" here.
=> "provider" ki help se iss "Store" ko provide krenge apne "App.js" ko, means access denge iss "store ka jo parent file h usko.
usko jha apn apne "Component Counter" ko call kr rhe h.
=> Means, jha pr apne project ki file ki starting h wha apn ko apne
store ko provide krna padta h.

=> So, will write:-

  import { Provider } from 'react-redux'
  import store from './Store'

15. Wrapped up that component in this provider and will provide store here,
so that sabko jo iss provider mein h wrapped unn sabko access mil skhe iss 
"store" ka.

 => function App() {

  return (
  
    <Provider store={store}>
     <Counter/>
    </Provider>
  
  )
}

=> Ab, need nhi h uss parent <></> container ki bhi as provider as a
parent container hi kaam kr rha h jisme sab wrapped h.

=> Hence, starting waali file yha main parent file jo bolo usme apne
ko dena padega apne store ko provider mein taaki saare component file 
iss store ko access kr skhe.

=> Hence, project is done with use of "react-redux"

<--- And this project working fine on local host server, no error or any issue. -->


<!-- General doubt -->
=> But, bhaiya abhi bhi yhe kese pta chal rha h "store' ko ki usko
wo increment, decrement, reset waale reducer fn uss slice1 k hi execute krwane h.
=> Means, humne toh just call kiya dispatch k saath apne unn reducer fn ko.

=> Let firstly check these function in console ki inke andar kya h, tb apna doubt 
aur dimag dono khulenge.
=> Will write:- (In, compoennt file)
   
    console.log(Increment());
    console.log(Decrement());
   

{type: 'slicer1/Increment', payload: undefined}

=> yhe above isse internally obj structure se pta lg rha ki apne inn fn k saath automatically wo slice bhi attached h.
jisse store smjh pa rha h ki mujhe konse slicer k data dena h.

=> Isse ek cheez clear hui hogi ki humne unn funtions ko export ".actions" krke
kyun liya tha, means mein normal way se bhi kra skta tha export but humne ".actions" 
se hi kyun kraya inko export.

=> Means, we can say that ".actions" behind the seen kuch to essa kaam kr rha h
jisse isne inn reducer functions ko kuch super power de di h jisse inke
saath hi slicer naam attach hoke jha rha h store k pass.

=> Means, Isse apne "reactSlicer" k pass ek ".actions" krke property h jo apne ko
internally wo obj k form m bhaut saari cheeze attach krke de rha h jisme se
slicername bhi h iska part.

=> Ab aap chaao toh store ko bhi console krke check kr skte ho, yhe bhi ek
object h but a global object jisme bhat saari cheeze h jese yhe dispatch aur bhi bhuat
si cheeze.

   console.log(store);


=> Yha apn ne apne poore process mein useState, useEffect wgrh hook kisi ka use nhi kra,
ba useSelector ki help se hi kaam ho gya sab.

<!-- One more point -->
=> This "useSelector" ko iss use ko of code yha bol skte h apne
ki iss useSelector ko hi wich we have used ek naam diya gya h iss process ko:-

   => "Subscribing to the event"
  
     const count = useSelector((state)=>state.slice1.count);

=> Isko "Subscribing to the event" bhi khete h bhaut jane jo upar use kr rhe h useSelector ko.
=> Means event ko listen krna.     

<!-- Redux Part 02 -->
=> Let understand all things in depth:-

=> Firtly, let check this "Store" in console, there are many things in this object:-

=> Isme sabse phele jo h jauri samjhna wo h "subscribe" => jab bhi koi data ko fetch krte h apne store se usko hum "subscribe" khete h.
=> Jese, apne count ki vlaue ko fetch kr rhe the useSelector hook ki help se toh wha "Subsribing to the event" process ho rha h.
=> Baaki isme sab whi normal cheeze h dispatch, getstate wgrh, so iss store m aur jada kuch h nhi
smjane ko.

<!-- Important -->

=> Now, main things which is very important to check:- (Slicer1.js file)

   => let check this "reactSlicer" on console, bcoz we have 2 doubts jiska hume solution chaiye:-

   1. reactSlicer.actions; => yhe humne isse kyun likha jab hum direct "reactSlicer.reducers.increment"
   esse bhi likh skte the. ??

   2. And "export default reactSlicer.reducer"; 
     =>  yha humne ".reducer" kyun likha h jabki ".reducers" hona chaiye tha. ??


=> Yhe upar 2 doubt k solution ko smjhne k liye apn ko smjhna hoga ki apn jab
dispcth k saath call kr rhe h apne fn ko jese => dispatch(Increment()) iske saath
apna slicer kese jha rha h automatically.

=> Let check on console:-  console.log(Increment());

=> Ab yhe jo apna fn h "Increment" yhe bhi as object hi jata h apna store k pass as
console pr bhi object hi show kr rha h.

=> {type:"slice1/Increment,payload:"undefined}, let's understand this:-

=> Iss obj mein 2 cheeze hoti h:- "type" & "payload"

=> Means, kisi bhi action k pass yhe dono cheeze hoti h.

<!-- 2 Things in any action -->
=> Action means jese increment, decrement wgrh yhe sab.
=> Kisi bhi action k pass hoti h 2 things:-

1. Type
2. Payload

=> Type mein present hota h apna fn aur usse related slice jo attach rheta h iske saath:-

  type:"slice1/Increment" & payload:"undefined

=> Means, yhe above object jata h store k pass jab dispatch use krte h fn call k saath  
=> Aur issi poore obj ko apne bolte h ek "Action" => {type:"slice1/Increment,payload:"undefined}

=> That's why humne likha tha export krte time:- 
   
   => export const {Increment,Decrement,Reset} = reactSlicer.actions;

   => Means, apne yhe fn normal fn nhi h, yhe h "actions", isliye ".actions" krke export kiya tha.

<!-- Now, check how this "ReactSlicer" looks like -->   
=> Sabse phele isko export krwa denge:-  "Slicer1.js" file:-
   
   => export {reactSlicer};  

=> Ab isko import kr lete h apne parent mein file mein (App.js) aur fhir console krke check kr lenge:-

   import { reactSlicer } from './Slicer1';
   console.log(reactSlicer);

=> Ab console pr check krein toh apn ne jo reactSlicer me bnaye the initalstate aur reducer wgrh wo toh h hi
as obj present but saath mein aur bhi cheeze h.

1. "actions" krke property h isme jha saare fn h as value, that's why hum "ReactSlicer".actions krke expoert kr rhe the.

2. "type" krke prperty bhi h jisme apna fn k saath slice attach h, so yha se apna wo doubt bhi
solve ho gya ki dispatch k saath jab hum call kr rhe the fn ko yhe obj kha se aarha tha, so wo obj bhi 
yhi se aaya apne ReactReducer se.

<!-- Can ask in interview ki why yhe as actions bhej rha h or why we using "actions" -->
=> bcoz apne store ko pta hona hona chaiye wo jo fn ko hum access krna chaate h wo kis slice ka part h
as same name se bhaut fn ho kste h but slice name toh unique hi rhega apne liye.
=> Means, mein jab bhi fn ko dispatch krta hu toh uss store ko btana ki mera yhe fn kis slice ka aprt h.
=> Aur actions automatically inn fn ko as action mein convert kr deta h jisme slicename/fnname as type present 
rheta h.

3. "reducer" krke property h isliye apne exort kr rhe the iss form mein:- export default reactSlicer.reducer;


=> Means, ".actions" apne functions ko automatically action mein convert kr deta h & yhe action bta deta h ki wo fn konse slice k part h, means iss format mein convert kr deta h => {type:"slice1/Increment" & payload:"undefined} aur isk export krwate h for all these 3 functions using .actions.
=> Aur issi format apne "store" k pass iformation jaati h jab dispatch krte h unn fn's ko.

=> Hence, yhe sab apne liye actions krta h aur actions kudh create hota h auto yhe apne create nhi krte h.

------  Internally working cleared now -------

<!-- Interview question, Important point -->
=> Apne slice min jo "initialState:{count:0}" iss state ki value h jo ki obj k form m
store h yhe change kese ho rhi h jab apne "count+1" kr rhe h reducer mein tb, as
we know that jo by reference store hote h memory mein like: object, arr yhe sab ki agar value change ho rhi h within that obj and arr then wo changes show nhi krte h but yha changes show kese kr rha h.
=> Means, humne ek apne myntra waale project mein bhi same case handle kiya tha ki mein jab apne same array mein value change kr rhe toh toh reflect nhi kr rha tha UI pr, fhir humne nye array mein value daali wo purani with updated value tb jaake relect hue changes.
=> Hence, question yhi h ki yha kese bina object nya bnaye same obje mein update count ki value bhi show kr rhi h ??
=> As, we know that obj k changes tbhi propogate hote h jab nya object allocate hoga.

=> Let, understand the reason of this case.

<!-- Reason -->
=> Jesa humne jana ki obj k changes tbhi propogate hote h jab nya object allocate hoga warna nhi.

=> The reason behind this is => "Immer"
=> "Immer" apne liye yhe kaam kr rha h redux mein.
=> Immer ne ek super power de di apne ko ki aap directly apne project ko mutate kr do aur mein kudh behind the seen yhe immer bhi iss object ko nya object laake dega.

=> Let check ki phele k zamane mein apn kese krte the same kaam jab yhe "Immer" nhi tha apne pass:-

   Increment: (state)=>{state.count=state.count+1}, => Yhe jo abhi latest krte h wo.

   Increment: (state)=>{
      return {...state, count:state.count+1} => yhe esse phele krte the apne
   },

   => Iss old way waali line se kya ho rha h let understand:-

    => Sabse phele "...state" spread operator use kiya bcoz wo yhe state mein means initaiState ko yhe point kr rha h jo state isme already kuch values hongi aur hum chaate h wo bhi rhe apne pass isliye spread operator se khol diya apne mein state mein jo values pdi h sab aagyi yha. 
    => Then humne likha "count:state.count+1" iska mtlb count:1 agar phele 0 thi toh ab 1 ho gyi, so poora essa show krega ab:-

      => return {count:0, count:1} => first count:0 apni poorani value h jo apread operator se aayi h aur baad waali update, so ab count:0 hatt kr 1 ho jaayga.

      => so, finally ab jo return ho rha h object wo hoga:-

        => return{count:1}

   => Yhe tha apna wo apna object => "initialState:{count:0}", jha se apne spread operator se old value la rhe the as "state" k andar.

   => Let understand this "spread" opertaor use here in more detail:-

   => Maan lo iss object mein aur bhi values thi count k saath, let isko khol kr check krte h like:-

     const initialState = {
      count:0,
      value:1,
      loggedinUser:true,}    

   => So, ab aap jab old way se wo apna new object bna kr usme updated value daal rhe h jese upar kiya apne ne tb, spread ki vjh se purani yhe saari values uss object mein aajayegi :-
    
    return {...state, count:state.count+1}; 

    return(count:0,value:1, loggedinUser:true, count:state.count+1 );

    => Means yhe "...state" ki jgh => "count:0,value:1, loggedinUser:true" yhe value poori aayegi.

    => Ab, right side se count ki value let suppose 1 aagyi aur phele 0 thi maan lo toh ab update ho jaayegi cunt ki value aur finally apne ko mila apna new obj with updated value, like this:-

     return(count:1,value:1, loggedinUser:true);

     => Yhe return ho jaayea obj updated.

  => So, yhe tha complete phele k zamane ka way and uska working.
  => Ab, same kaam interally apne liye "Immer" krke de deta h apne ko.   

  => Let understand immer working internally:-

<!-- Immer internal working -->

=> Ab apne latest iss way mein use krte h without return any new object:-
   
    Increment: (state)=>{state.count=state.count+1},

=> Immer create krta h apne liye ek "draft", "draft" means:-

  => Jese yhe h apna object => "initialState:{count:0}", same essa hi obj pass krega.
  => Dratf means ek duplicate object original ka.
  => Yhe immer khe rha aapko jo bhi changes krne h iss duplicate draft waale mein
  changes kro, originally waale me nhi.

  => Means let yhe tha old original obj => {count:0}
  => Ab duplicate mein apn ne operation kiye aur wo count+1 ho gya => {count:1}

  => Ab, "immer" ki jimedari h wo inn dono obj ko compare krke updated value wala obj 
  retrun krayega same jese upar apne ne kra internally old way mein ussi way mein
  behind the seen immer apne ko return krke dega new updated value wala obj.

  <!-- Don't do this mistake -->
  => Kuch log yhe apni jo line h jha apne callback fn mein count ki value update kr rhe h, like below:-

       Increment: (state)=>{state.count=state.count+1},
       Decrement: (state)=>{state.count=state.count-1},

  => Iss line mein "return" nhi use krna h warna error dega.
  => Like this:-

      Increment: (state)=>{
         return state.count=state.count+1
         },

   => Error:- [Immer] An immer producer returned a new value and modified its draft. So, Either return a new value or modify tha draft.

   => Means, Immmer kheta h yha to nya object return kro updated jese old way mein krte the spread operator ki help se aur yha to aap mere draft(duplicate) obj ko update kro.

   => So, aap esse return nhi likh skte.

   => Aur ek aur wrong syntx likhte h kuch jane:-

        Increment: (state)=> state.count++ ;

        => Yhe bhi wrong h, as iss way mein likhte h callback k aage koi statement
        toh yhe automatic return ho jaati h.
        => Means, without curly braces auto return ho jata h.
        => Means, draft ko value mil rhi updated:- draft:1
        => Yhe draft nhi smjh paayega yhe 1 kya h, isliye drat expect krta h yha 
        toh nya object return kro yha iss count k andar changes kr dein esse:-
        
          {state.count=state.count+1},

# <---  Internally itna hi tha redux, isse jada need nhi h  --->    

<!-- Now, let make this project more complex and understand more concepts -->

=> Let make a new component for an input form, now jo value uss form mein daale
usske according counter ki value change ho jaaye essa krna h apne ko.
=> Means, jes ehi input m jo number dala k button pr click krien count ki value change ho jaaye.
=> Means, count ko dusre component mein bhi use kr skte h wo bas check krna h krke.
=> So, let's do this new funtionlaity.
 
<!-- STEPS -->
1. Let create a component name as "CustomCounter"
2. Make a input number type and button in return statment.
3. Now, need to handle that input through react not direct manually, means use os state. (Jese apn ne earlier apne projects mein kra h, like github waale mein)

<!-- General doubt here -->
=> Why we have created this number state variable in this component rather than
creating it in store in the form of slices ??
=> Bcoz, phele yhe smjho ki apne "store" ka kyu use krte the, taaki koi ek
state varible ko multiple component k saath share kr skhe.
=> But, agar koi ek state varible h apne pass jo bas kudh uss component ko apne liye use krna h, koi aur use nhi krega usko tb apn usko store me bnane ki bjaye
ussi component mein bnaynge jese bnate the normally useState hook ka use krke.
=> That's why hum yha locally bna rhe h issi component mein apne state ko.

=> Just common sense use krna h agar store mein banane ki need hi nhi h toh kyu bnaye.

4. Ab hum wo count ko toh access kr skhte h jo store mein pda h glbally but
iss btn pr click krke uski value kese change krun count ki, iske liye apn ko
koi ek function banana padega jo dispatch krega store mein pde fn ko.
 => Lekin store mei toh pde h apne increment, decrement waale fn aur unse to hoga nhi apna kaam.

 => So, let's a new fn in this slice1 reducer which is part of our store.
 => Let name of fn as "CustomIncreaser".

 => Ab apne chaate h wo ek jo fn bnaya h let suppose handleClick uske andar jo 
 hum dispatch use kr rhe usme ab iss "CustomIncreaser" bhej denge aur isme uss "number" state ko taaki change ho skhe wo count state value according to number value.
 => But krenge kese? => with help of "actions", like jse apne ne padha upar action mein value rheti h esse => {type:"slice1/increment",payload:"undefined"}.
 => Issi payload mein wo argument jo apne bhej rhe h upar "number" with dispatch wo argument chala jata h iss payload mein automatically.
 => Like this:-

  {type: "slice1/CustomIncreaser", payload:10} => here 10 apna "number" h

5. So, will write in below way in Slicer1.js:-

  const reactSlicer = createSlice({
    name:"slicer1",
    initialState:{count:0},
    reducers:{
        Increment: (state)=>{state.count=state.count+1},
        Decrement: (state)=>{state.count=state.count-1},
        Reset: (state)=>{state.count=0},
        CustomIncreaser: (state,action) => {state.count+= action.payload}
    }
})

=> This line added above:- CustomIncreaser: (state,action) => {state.count+= action.payload};

=> Means, "state" k saath satah "action" bhi argumnt le skta h apna yhe callback reducer fn.
=> Aur wo action mein 2 value hoti h type and payload, so yha apn ne bas payload ki value use kr li upar.

=> Hence, our problem solved.

6. In CustomerSlicer.jsx we have to write this below code to use dispatch and
that reducer fn which we have created above. like this:-

  => import { CustomIncreaser } from "./Slicer1";
  => import { useDispatch } from "react-redux";

 => function handleClick(){
        dispatch(CustomIncreaser(number));
    }

 => <button onClick={handleClick}>Change</button>

 => Hence, ab agar check krte h project toh abhi bhi ek issue h:-
   
   => Ab jese maan lo increment btn pr click krke 1 kra fhir input mein 10 dala aur btn pr click kre toh wo result mein count ki value 110 kr de rha h.
   => Essa ilsiye ho rha bcoz e.target.value se wo wha as string k form mein value utha rha h isliye add krta jha rha h value as string.

   => So, last mein chnage kr denge iss "number" ko in number format jab dispatch kr rhe h apne, like this:-

      dispatch(CustomIncreaser(Number(number)));

   => Ab aap chaate ho ki wo input waali clear ho jaaye show na krein after count value print, so just call that state fn and pass empty value, like this:-
    
     => setNumber("");

  => Hence, now value add ho rhi h shi se aur ab shi output aarha h.
  => So, we had done this funtionlaity when we give input number and click on btn then that count value will change by it by adding that value in previous value.

<!-- let's make a real world usecase project -->
=> Now, let used our all the concepts that we have learned in a realworld use case.

=> If, we check zoato or swiggy or any webiste they have a functionality "Add to cart" and "Remove to Card" where the count show when user click on any card component.
=> Means, globally wo count ka acces saare component k pass rheta h aur jab + & - pr click
krte h toh wo count ki vali uss component mein bhi show hoti h change hoti hi aur apne "Cart" mein bhi.
=> Let's create this project
    