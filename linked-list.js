class Node {
    constructor(key, value, nextNode = null) {
        this.key = key;
        this.value = value;
        this.nextNode = nextNode;
    }
}

class LinkedList {
    constructor(...entries) {
        this.head = null;

        if (entries.length === 0) return;

        this.head = new Node(entries[0].key, entries[0].value);

        let current = this.head;

        for (let i = 1; i < entries.length; i++) {
            current.nextNode = new Node(entries[i].key, entries[i].value);
            current = current.nextNode;
        }
    }

    append(key, value) {
        let current = this.head;

        if(this.head === null) {
            this.head = new Node(key, value);
        } else {
            while(current.nextNode !== null) {
                current = current.nextNode;
            }
    
            current.nextNode = new Node(key,value);
        }      
    }
        
    prepend(key, value) {
        const newNode = new Node(key,value);

        if(this.head === null) {
            this.head = newNode;
        } else {
            newNode.nextNode = this.head;
            this.head = newNode;
        }
    }    

    size() {
        let size = 0;

        if(this.head === null) {
            return size;
        } else {
            let current = this.head;
            do {
                size++;
                current = current.nextNode;
            } while(current !== null);
            return size;
        }
    }

    //return the first value of the LinkedList, if it's empty, return undefined
    getHead() {
        return this.head === null 
            ? undefined
            : {key: this.head.key, value: this.head.value}
    }

    //return the tail of the LinkedList, if it's empty, return undefind
    getTail() {
        if(this.head === null) {
            return undefined;
        } else {
            let current = this.head;

            while(current.nextNode !== null) {
                current = current.nextNode;
            }

            return {key: current.key, value: current.value}
        }
    }

    //return the value of given index; if there is no node at the given index, return undefined
    at(index) {
        let current = this.head;

        for(let i = 0; i < index; i++) {
            if(current === null) return undefined;
            current = current.nextNode;
        }

        return current === null ? undefined : {key: current.key, value: current.value};
    }

    //remove the fisrt node from the list and return the value, if it's used on an empty list, just return undefined
    pop() {
        if(this.head === null) return undefined;

        const theFirstNode = this.head;
        const theReturnValue = {key: theFirstNode.key, value: theFirstNode.value};
        this.head = theFirstNode.nextNode;
        return theReturnValue;
    }

    contains(key) {
        let current = this.head;

        if(current === null) return false;

        do {
            if(current.key === key) return true;
            current = current.nextNode;
        } while(current !== null)

        return false;
    }

    //if not find, return -1
    findIndex(key) {
        let current = this.head;
        let i = 0;

        if(current === null) return -1;

        do {
            if(current.key === key) return i;
            i++;
            current = current.nextNode;
        } while(current !== null)

        return -1;
    }

    toString() {
        let stringArray = [];
        let current = this.head;

        if(this.head === null) return '';

        do {
            stringArray.push(`${current.key}: ${current.value}`);
            current = current.nextNode;
        } while(current !== null)

        return stringArray.length === 0 ? [] : '( '+`${stringArray.join(' ) -> ( ')}` + ' ) -> null';
    }

    //insert [...extraValues] at index
    insertAt(index, ...extraEntries) {

        //Edge Case: if index is not acceptable(just thorw error)
        //judge if index is (0, linkedlist.size())
        if(index < 0 || index > this.size()) {
            throw new RangeError('index should be integer larger than 0 and smaller than linkedlist\'s length');
        }

        //Edge Case: if insert nothing(just return, do nothing)
        if(extraEntries.length === 0) return;

        //create a new linkedlist with 'newHead'
        const newHead = new Node(extraEntries[0].key, extraEntries[0].value);
        let currentNew = newHead;
        for(let i = 1; i < extraEntries.length; i++) {
            currentNew.nextNode = new Node(extraEntries[i].key, extraEntries[i].value);
            currentNew = currentNew.nextNode;
            //'currentNew' now point to the last Node of new linkedlist
        }

        //find the index's Valuesprevious node(index start at 0)
        let currentOld = this.head;
        if(index !== 0) {
            for(let j = 0; j < index - 1; j++) {
                currentOld = currentOld.nextNode;//currentOld now point to the previous node of the Index node, where the new list should insert after
            }
        }

        //Edge Case: if index is 0(cannot use 'index-1')
        if(index === 0) {
            currentNew.nextNode = this.head;
            this.head = newHead;
            return;
        }

        //insert
        const insertStart = currentOld;
        //Edge Case: if original list is empty(cannot use 'this.head.next')
        const insertEnd = currentOld === null ? null : currentOld.nextNode;
        insertStart.nextNode = newHead;
        currentNew.nextNode = insertEnd;
    }

    removeAt(index) {
        //Edge Case: if list is empty, do nothing
        if(this.size() === 0) return;

        //Edge Case: if index is outof range, throw range error
        if(index < 0 || index > this.size() - 1) {
            throw new RangeError("index must be between 0 and list length - 1");
        }

        let current = this.head;

        if(index === 0) {
            this.head = this.head.nextNode;
            return;
        }

        //find the previous node of the index node
        for(let i = 0; i < index - 1; i++) {
            current = current.nextNode;
        }

        current.nextNode = current.nextNode.nextNode;
    }

    write(key, value) {
        if(this.head === null) {
            this.head = new Node(key, value);
            return;
        }

        let current = this.head;

        while(current !== null) {
            if(current.key === key) {
                current.value = value;
                return;
            }

            if(current.nextNode === null) {
                current.nextNode = new Node(key, value);
                return;
            }

            current = current.nextNode;
        }

    }

    get(key) {
        if(this.head === null) return null;

        let current = this.head;
        while(current !== null) {
            if(current.key === key) return current.value;
            current = current.nextNode;
        }
        
        return null;
    }

    remove(key) {
        if(this.head === null) return false;

        if(this.head.key === key) {
            this.head = this.head.nextNode;
            return true;
        } else {
            let current = this.head;
            while(current.nextNode !== null) {
                if(current.nextNode.key === key) {
                    current.nextNode = current.nextNode.nextNode;
                    return true;
                }
                current = current.nextNode;
            }
            return false;
        }
    }

    getKeys() {
        let keysArray = [];
        if(this.head === null) {
            return keysArray;
        }
         
        let current = this.head;
        while(current !== null) {
            keysArray.push(current.key);
            current = current.nextNode;
        }
        return keysArray;
    }

    getValues() {
        let valuesArray = [];
        if(this.head === null) {
            return valuesArray;
        }

        let current = this.head;
        while(current !== null) {
            valuesArray.push(current.value);
            current = current.nextNode;
        }

        return valuesArray;
    }

    clear() {
        this.head = null;
    }

}




export {LinkedList};